const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const config = require('./utils/config')
const middleware = require('./utils/middleware')
const usersRouter = require('./controllers/users')
const loginRouter = require('./controllers/login')
const boardsRouter = require('./controllers/boards')
const cardsRouter = require('./controllers/cards')
const columnsRouter = require('./controllers/columns')

mongoose.set('strictQuery', false)

mongoose.connect(config.MONGODB_URI)
    .then(() => console.log('connected to MongoDB'))
    .catch((error) => console.log('error connecting to MongoDB:', error.message))

const app = express()

app.use(cors({ origin: config.CLIENT_URL }))
app.use(express.json())

app.use('/api/users', usersRouter)
app.use('/api/login', loginRouter)
app.use('/api/boards', middleware.userExtractor, boardsRouter)
app.use('/api/cards', middleware.userExtractor, cardsRouter)
app.use('/api/columns', middleware.userExtractor, columnsRouter)

app.use(middleware.unknownEndpoint)
app.use(middleware.errorHandler)

module.exports = app