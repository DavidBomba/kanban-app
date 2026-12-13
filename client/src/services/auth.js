import axios from 'axios'
import { apiUrl } from './config'

const login = async (credentials) => {
    const response = await axios.post(`${apiUrl}/login`, credentials)
    return response.data
}

const register = async (newUser) => {
    const response = await axios.post(`${apiUrl}/users`, newUser)
    return response.data
}

export default { login, register }