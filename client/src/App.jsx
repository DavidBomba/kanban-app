import { useState } from "react"
import Notification from "./components/Notification"
import LoginForm from "./components/LoginForm"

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
    const [message, setMessage] = useState(null)

    const showMessage = (text) => {
        setMessage(text)
        setTimeout(() => setMessage(null), 5000)
    }

    const handleLogout = () => {
        window.localStorage.removeItem(STORAGE_KEY)
        setUser(null)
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
            {user === null && <LoginForm onLogin={handleLogin} onError={handleError}/>}
            {user !== null && <p>Logged in</p>}
        </div>
    )
}

export default App