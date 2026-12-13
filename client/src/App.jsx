import { useState } from "react"
import Notification from "./components/Notification"
import LoginForm from "./components/LoginForm"
import BoardList from "./components/BoardList"
import BoardView from "./components/BoardView"

const STORAGE_KEY = 'kanbanUser'

const loadStoredUser = () => {
    try {
        const stored = window.localStorage.getItem(STORAGE_KEY)
        return stored ? JSON.parse(stored) : null
    } catch {
        return null
    }
}


const App = () => {
    const [user, setUser] = useState(loadStoredUser)
    const [selectedBoardId, setSelectedBoardId] = useState(null)
    const [message, setMessage] = useState(null)

    const showMessage = (text, type= 'error') => {
        setMessage({text, type})
        setTimeout(() => setMessage(null), 5000)
    }

    const handleLogout = () => {
        window.localStorage.removeItem(STORAGE_KEY)
        setUser(null)
        setSelectedBoardId(null)
    }

    const handleLogin = (loggedUser) => {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedUser))
        setUser(loggedUser)
    }

    const handleError = (error) => {
        if (error.response && error.response.status === 401 && user !== null) {
            handleLogout()
            showMessage('Session expired, please log in again')
            return
        }
        const hasApiMessage = error.response && error.response.data && error.response.data.error
        showMessage(hasApiMessage ? error.response.data.error : 'Something went wrong')
    }

    return (
        <div>
            <header>
                <h1>Kanban</h1>
                {user !== null && (
                    <div>
                        <span>{user.username}</span>
                        <button type="button" onClick={handleLogout}>Log out</button>
                    </div>
                )}
            </header>
            <Notification message={message} />
            {user === null && <LoginForm onLogin={handleLogin} onError={handleError} />}
            {user !== null && selectedBoardId === null && (
                <BoardList user={user} onSelect={setSelectedBoardId} onError={handleError} />
            )}
            {user !== null && selectedBoardId !== null && (
                <BoardView 
                    boardId={selectedBoardId}
                    user={user}
                    onBack={() => setSelectedBoardId(null)}
                    onError={handleError}
                />
            )}
        </div>
    )
}

export default App