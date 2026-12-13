import { useState, useEffect } from "react"
import boardService from '../services/boards'
import Column from './Column'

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
                        cards={cards.filter(card => card.column === column.id)}
                    />
                ))}
            </div>
        </div>
    )
}

export default BoardView