import { useState, useEffect } from "react"
import boardService from '../services/boards'
import Column from './Column'
import cardService from '../services/cards'
import columnService from '../services/columns'
import ColumnForm from "./ColumnForm"

const BoardView = ({ boardId, user, onBack, onError }) => {
    const [board, setBoard] = useState(null)
    const [columns, setColumns] = useState([])
    const [cards, setCards] = useState([])

    useEffect(() => {
        const loadBoard = async () => {
            try {
                const data = await boardService.getOne(boardId, user.token)
                setBoard(data.board)
                setColumns(data.columns)
                setCards(data.cards)
            } catch (error) {
                onError(error)
            }
        }
        loadBoard()
        //eslint-disable-next-line react-hooks/exhaustive-deps
    }, [boardId, user.token])

    const addCard = async (columnId, title) => {
        try {
            const card = await cardService.create({ title, columnId }, user.token)
            setCards(cards.concat(card))
        } catch (error) {
            onError(error)
        }
    }

    const updateCard = async (cardId, changes) => {
        try {
            const updated = await cardService.update(cardId, changes, user.token)
            setCards(cards.map(card => (card.id === cardId ? updated : card)))
        } catch (error) {
            onError(error)
        }
    }

    const moveCard = (cardId, columnId) => updateCard(cardId, {columnId})

    const deleteCard = async (cardId) => {
        try {
            await cardService.remove(cardId, user.token)
            setCards(cards.filter(card => card.id !== cardId))
        } catch (error) {
            onError(error)
        }
    }

    const addColumn = async (title) => {
        try {
            const column = await columnService.create({title, boardId: board.id}, user.token)
            setColumns(columns.concat(column))
        } catch (error) {
            onError(error)
        }
    }

    const renameColumn = async (columnId, title) => {
        try {
            const updated = await columnService.update(columnId, { title }, user.token)
            setColumns(columns.map(column => (
                column.id === columnId 
                ? updated
                : column)))
        } catch (error) {
            onError(error)
        }
    }

    const deleteColumn = async (columnId) => {
        try {
            await columnService.remove(columnId, user.token)
            setColumns(columns.filter(column => column.id !== columnId))
            setCards(cards.filter(card => card.column !== columnId))
        } catch (error) {
            onError(error)
        }
    }

    if (board === null) {
        return (
            <div>
                <button type="button" onClick={onBack}>
                    Back to boards
                </button>
                <p>Loading...</p>
            </div>
        )
    }

    return (
        <div>
            <button type= "button" onClick={onBack}>
                Back to boards
            </button>
            <h2>{board.title}</h2>
            <div className="board">
                {columns.map(column => (
                    <Column 
                        key={column.id}
                        column={column}
                        columns={columns}
                        cards={cards.filter(card => card.column === column.id)}
                        onAddCard={addCard}
                        onMoveCard={moveCard}
                        onDeleteCard={deleteCard}
                        onRenameColumn={renameColumn}
                        onDeleteColumn={deleteColumn}
                        onUpdateCard={updateCard}
                    />
                ))}
                <ColumnForm onAddColumn={addColumn} />
            </div>
        </div>
    )
}

export default BoardView