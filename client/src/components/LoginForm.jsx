import { useState } from "react";
import authService from '../services/auth'

const LoginForm = ({ onLogin, onError }) => {
    const [isRegister, setIsRegister] = useState(false)
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = async (event) => {
        event.preventDefault()
        try {
            if (isRegister) {
                await authService.register({ username, email, password })
            }
            const user = await authService.login( { email, password })
            onLogin(user)
        } catch (error) {
            onError(error)
        }
    }
    return (
        <form onSubmit={handleSubmit} className="login-form">
            <h2>{isRegister ? 'Create account' : 'Log in'}</h2>
            {isRegister && (
                <input 
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    placeholder="Username"
                />
            )}
            <input 
                type='email'
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email"
            />
            <input 
                type='password'
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Password"
            />
            <button type="submit">{isRegister ? 'Sign up' : 'Log in'}</button>
            <button type="button" onClick={() => setIsRegister(!isRegister)}>
                {isRegister ? 'I already have an account' : 'Create an account'}
            </button>
        </form>
    )
}

export default LoginForm