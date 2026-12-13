import axios from 'axios'
import { apiUrl, authConfig } from './config'

const baseUrl = `${apiUrl}/columns`

const create = async (newColumn, token) => {
    const response = await axios.post(baseUrl, newColumn, authConfig(token))
    return response.data
}

export default { create }