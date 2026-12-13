import { useState } from "react"
import Notification from "./components/Notification"
import LoginForm from "./components/LoginForm"

const App = () => {
    const [user, setUser] = useState(null)
    const [message, setMessage] = useState(null)

    const showMessage = (text) => {
        setMessage(text)
        setTimeout(() => setMessage(null), 5000)
    }

    const handleError = (error) => {
        const hasApiMessage = error.response && error.response.data && error.response.data.error
        showMessage(hasApiMessage ? error.response.data.error : 'Something went wrong')
    }

    const handleLogin = (loggedUser) => {
        setUser(loggedUser)
    }

    return (
        <div>
            <h1>Kanban</h1>
            <Notification message={message} />
            {user === null
                ? <LoginForm onLogin={handleLogin} onError={handleError}/>
                : <p>Logged in as {user.username}</p>}
        </div>
    )
}

export default App