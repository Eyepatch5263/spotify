require('dotenv').config()

const { createServer } = require('http')
const connectDB = require('./lib/db')
const initializeSocket = require('./lib/socket')

const httpServer = createServer()
const port = process.env.PORT || 5000

initializeSocket(httpServer)

connectDB()
    .then(() => {
        httpServer.listen(port, () => {
            console.log(`Socket.IO service is listening on port ${port}`)
        })
    })
    .catch((error) => {
        console.error('Unable to start Socket.IO service:', error.message)
        process.exitCode = 1
    })
