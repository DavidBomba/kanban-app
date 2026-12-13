const columnsRouter = require('express').Router()
const Column = require('../models/column')
const Card = require('../models/card')
const { findAccessibleBoard } = require('../utils/boardAccess')
const { nextPosition } = require('../utils/position')

columnsRouter.post('/', async (request, response) => {
    const { title, boardId } = request.body

    if (!boardId) {
        return response.status(400).json({ error: 'boardId is required'})
    }

    const board = await findAccessibleBoard(boardId, request.user.id)
    if (!board) {
        return response.status(404).json({ error: 'board not found '})
    }

    const position = await nextPosition(Column, { board: board.id })
    const column = new Column({ title, board: board.id, position })
    const savedColumn = await column.save()

    response.status(201).json(savedColumn)
})

columnsRouter.patch('/:id', async (request, response) => {
    const column = await Column.findById(request.params.id)
    if (!column || !(await findAccessibleBoard(column.board, request.user.id))) {
        return response.status(404).json({ error: 'column not found' })
    }

    const { title } = request.body
    if (title !== undefined) column.title = title

    const updatedColumn = await column.save()
    response.json(updatedColumn)
})

columnsRouter.delete('/:id', async (request, response) => {
    const column = await Column.findById(request.params.id)
    if (!column || !(await findAccessibleBoard(column.board, request.user.id))) {
        return response.status(404).json({ error: 'column not found'})
    }

    await Card.deleteMany({ column: column.id})
    await column.deleteOne()
    response.status(204).end()
})

module.exports = columnsRouter