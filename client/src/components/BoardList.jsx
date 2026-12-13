import { useState, useEffect } from "react"
import boardService from '../services/boards'

const BoardList = ({ user, onSelect, onError }) => {
    const [boards, setboards] = useState([])
    const [title, setTitle] = useState('')

    useEffect(() => {
        const loadBoards = async () => {
            try {
                const data = await boardService.getAll(user.token)
                setboards(data)
            } catch (error) {
                onError(error)
            }
        }
        loadBoards()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user.token])

    const createBoard = async (event) => {
        event.preventDefault()
        try {
            const board = await boardService.create(title, user.token)
            setboards(boards.concat(board))
            setTitle('')
        } catch (error) {
            onError(error)
        }
    }

    const deleteBoard = async (board) => {
        if (!window.confirm(`Delete board "${board.title}" and all its cards?`)) {
            return
        }
        try {
            await boardService.remove(board.id, user.token)
            setboards(boards.filter(b => b.id !== board.id))
        } catch (error) {
            onError(error)
        }
    }

    return (
        <div>
            <h2>My boards</h2>
            <form onSubmit={createBoard}>
                <input 
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder= "New board title"
                />
                <button type="submit">Create</button>
            </form>
            <ul className='board-list'>
                {boards.map(board => (
                    <li key ={board.id}>
                        <button type="button" onClick={() => onSelect(board.id)}>
                            {board.title}
                        </button>
                        <button tyoe="button" onClick={() => deleteBoard(board)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default BoardList