const boardsRouter = require('express').Router()
const Board = require('../models/board')
const Column = require('../models/column')
const Card = require('../models/card')
const { findAccessibleBoard } = require('../utils/boardAccess')
const { request } = require('../app')

boardsRouter.get('/', async (request, response) => {
    const boards = await Board.find({
        $or: [{ owner: request.user.id }, { members: request.user.id }]
    })
    response.json(boards)
})

boardsRouter.post('/', async (request, response) => {
    const board = new Board({ title: request.body.title, owner: request.user.id })
    const savedBoard = await board.save()

    const defaultTitles = ['Pending', 'In progress', 'Done']
    await Column.insertMany(
        defaultTitles.map((title, index) => ({ title, board: savedBoard.id, position: index}))
    )

    response.status(201).json(savedBoard)
})

boardsRouter.get('/:id', async (request, response) => {
    const board = await findAccessibleBoard(request.params.id, request.user.id)
    if (!board) {
        return response.status(404).json({ error: 'board not found' })
    }
    
    const columns = await Column.find({ board: board.id}).sort({ position: 1})
    const cards = await Card.find({ board: board.id}).sort({ position: 1 })
    response.json({ board, columns, cards })
})

boardsRouter.delete('/:id', async (request, response) => {
    const board = await Board.findOneAndDelete({
        _id: request.params.id, 
        owner: request.user.id})
    if(!board) {
        return response.status(404).json({ error: 'board not found' })
    }

    await Column.deleteMany({ board: board.id })
    await Card.deleteMany({ board: board.id})
    response.status(204).end()
})

module.exports = boardsRouter