const cardsRouter = require('express').Router()
const Column = require('../models/column')
const Card = require('../models/card')
const { findAccessibleBoard } = require('../utils/boardAccess')
const { nextPosition } = require('../utils/position')

cardsRouter.post('/', async (request, response) => {
    const { title, columnId } = request.body
    
    const column = await Column.findById(columnId)
    if(!column || !(await findAccessibleBoard(column.board, request.user.id))) {
        return response.status(404).json({ error: 'column not found' })
    }

    const position = await nextPosition(Card, { column: column.id })
    const card = new Card({ title, column: column.id, board: column.board, position})
    const savedCard = await card.save()

    response.status(201).json(savedCard)
})

cardsRouter.patch('/:id', async (request, response) => {
    const card = await Card.findById(request.params.id)
    if(!card || !(await findAccessibleBoard(card.board, request.user.id))) {
        return response.status(404).json({ error: 'card not found' })
    }

    const { title, description, dueDate, columnId } = request.body

    if (title !== undefined) card.title = title
    if (description !== undefined) card.description = description
    if (dueDate !== undefined) card.dueDate = dueDate

    if (columnId && columnId !== card.column.toString()) {
        const newColumn = await Column.findById(columnId)
        if (!newColumn || newColumn.board.toString() !== card.board.toString()) {
            return response.status(400).json({ error: 'invalid column' })
        }
        card.column = newColumn.id
        card.position = await nextPosition(Card, { column: newColumn.id})
    }

    const updatedCard = await card.save()
    response.json(updatedCard)
})

cardsRouter.delete('/:id', async (request, response) => {
    const card = await Card.findById(request.params.id)
    if (!card || !(await findAccessibleBoard(card.board, request.user.id))) {
        return response.status(404).json({ error: 'card not found' })
    }

    await card.deleteOne()
    response.status(204).end()
})

module.exports = cardsRouter