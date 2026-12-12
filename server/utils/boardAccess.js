const Board = require('../models/board')

const findAccessibleBoard = (boardId, userId) => 
    Board.findOne({
        _id: boardId,
        $or: [
            { owner: userId },
            { members: userId }
        ]
    })

module.exports = { findAccessibleBoard }
