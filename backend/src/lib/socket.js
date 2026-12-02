const { verifyToken } = require('@clerk/backend')
const { Server } = require('socket.io')
const Message = require('../models/message.model')

const initializeSocket = (server) => {
    const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:3000')
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean)
    const io = new Server(server, {
        cors: {
            origin: allowedOrigins,
            credentials: true
        }
    })

    const userSocket = new Map()
    const userActivities = new Map()

    io.use(async (socket, next) => {
        const { userId, token } = socket.handshake.auth || {}
        if (typeof userId !== 'string' || typeof token !== 'string' || !process.env.CLERK_SECRET_KEY) {
            return next(new Error('Unauthorized'))
        }

        try {
            const authorizedParties = allowedOrigins
            const claims = await verifyToken(token, {
                secretKey: process.env.CLERK_SECRET_KEY,
                authorizedParties
            })
            if (claims.sub !== userId) return next(new Error('Unauthorized'))
            socket.data.userId = userId
            return next()
        } catch {
            return next(new Error('Unauthorized'))
        }
    })

    io.on('connection', (socket) => {
        socket.on('user_connected', (userId) => {
            if (userId !== socket.data.userId) return
            userSocket.set(userId, socket.id)
            userActivities.set(userId, 'online')
            io.emit('user_connected', userId)
            io.emit('users_online', Array.from(userActivities.keys()))
            socket.emit('activities', Array.from(userActivities.entries()))
        })

        socket.on('update_activity', ({ userId, activity } = {}) => {
            if (userId !== socket.data.userId || typeof activity !== 'string') return
            userActivities.set(userId, activity)
            io.emit('activities_updated', { userId, activity })
        })

        socket.on('send_message', async (data = {}) => {
            try {
                const { senderId, receiverId, content } = data
                if (
                    senderId !== socket.data.userId
                    || typeof receiverId !== 'string'
                    || typeof content !== 'string'
                    || !content.trim()
                ) {
                    socket.emit('message_error', 'Invalid message')
                    return
                }

                const message = await Message.create({
                    senderId,
                    receiverId,
                    content: content.trim()
                })
                const receiverSocketId = userSocket.get(receiverId)
                if (receiverSocketId) io.to(receiverSocketId).emit('receive_message', message)
                socket.emit('message_sent', message)
            } catch (error) {
                console.error('Socket message could not be saved:', error.message)
                socket.emit('message_error', 'Message could not be sent')
            }
        })

        socket.on('disconnect', () => {
            let disconnectedUserId
            userSocket.forEach((socketId, userId) => {
                if (socketId === socket.id) {
                    disconnectedUserId = userId
                    userSocket.delete(userId)
                    userActivities.delete(userId)
                }
            })
            if (disconnectedUserId) {
                io.emit('user_disconnected', disconnectedUserId)
                io.emit('users_online', Array.from(userActivities.keys()))
            }
        })
    })
}

module.exports = initializeSocket
