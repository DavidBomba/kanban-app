const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const config = require('./utils/config')
const middleware = require('./utils/middleware')

mongoose.set('strictQuery', false)

mongoose.connect(config.MONGODB_URI)
    .then(() => console.log('connected to MongoDB'))
    .catch((error) => console.log('error connecting to MongoDB:', error.message))

const app = express()

app.use(cors({ origin: config.CLIENT_URL }))
app.use(express.json())

app.use(middleware.unknownEndpoint)
app.use(middleware.errorHandler)

module.exports = app