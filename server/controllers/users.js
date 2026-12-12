const bcrypt = require('bcrypt')
const usersRouter = require('express').Router()
const User = require('../models/user')

usersRouter.post('/', async (request, response) => {
    const { username, email, password } = request.body

    if (!password || password.length < 6) {
        return response.status(400).json({ error: 'password must be at least 6 characters long' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const user = new User({ username, email, passwordHash })
    const savedUser = await user.save()

    response.status(201).json(savedUser)
})

module.exports = usersRouter