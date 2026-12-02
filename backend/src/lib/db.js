const mongoose = require('mongoose')

const connectDB = async () => {
    const uri = process.env.MONGO_DB_URI
    if (!uri) throw new Error('MONGO_DB_URI is not configured')

    const connection = await mongoose.connect(uri, { authSource: 'admin' })
    console.log(`MongoDB connected: ${connection.connection.host}`)
    return connection
}

module.exports = connectDB
