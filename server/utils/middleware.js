const jwt = require('jsonwebtoken')
const config = require('./config')
const User = require('../models/user')

const userExtractor = async (request, response, next) => {
    const authorization = request.get('authorizarion')
    if(!authorization || !authorization.startsWith('Bearer ')) {
        return response.status(401).json({ error: 'token missing' })
    }

    const decodedToken = jwt.verify(authorization.replace('Bearer ', ''), config.SECRET)
    const user = await User.findById(decodedToken.id)
    if(!user) {
        return response.status(401).json({ error: 'user not found' })
    }

    request.user = user
    next()
}

const unknownEndpoint = (request, response, next) => {
    response.status(404).send({ error: 'unknown endppoint' })
}

const errorHandler = (error, request, response, next) => {
    console.error(error.message)

    if (error.name === 'CastError') {
        return response.status(400).send({ error: 'malformatted id' })
    }
    if (error.name === 'ValidationError') {
        return response.status(400).json({ error: error.message })
    } 
    if (error.name === 'MongoServerError' && error.message.includes('E11000 duplicate key error')) {
        return response.status(400).json({ error: 'email already registered' })
    } 
    if (error.name === 'JsonWebTokenError') {
        return response.status(401).json({ error: 'token invalid' })
    }
    if (error.name === 'TokenExpiredError') {
        return response.status(401).json({ error: 'token expired' })
    }

    response.status(500).json({ error: 'internal server error '})
}

module.exports = { userExtractor, unknownEndpoint, errorHandler}