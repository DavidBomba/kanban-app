const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const loginRouter = require('express').Router()
const User = require('../models/user')
const config = require('../utils/config')

loginRouter.post('/', async (request, response) => {
    const { email, password } = request.body

    if(!email || !password) {
        return response.status(400).json({ error: 'email and password required' })
    }

    const user = await User.findOne({ email: email.toLowerCase() })
    const passwordCorrect = user === null
        ? false
        : await bcrypt.compare(password, user.passwordHash)

    if(!(user && passwordCorrect)) {
        return response.status(401).json({ error: 'invalid email or password' })
    }

    const userForToken = { email: user.email, id: user.id }
    const token = jwt.sign(userForToken, config.SECRET, { expiresIn: 60 * 60 * 24 * 7})

    response.status(200).send({ token, username: user.username, email: user.email })
})

module.exports = loginRouter