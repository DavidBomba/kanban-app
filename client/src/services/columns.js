import axios from 'axios'
import { apiUrl, authConfig } from './config'

const baseUrl = `${apiUrl}/columns`

const create = async (newColumn, token) => {
    const response = await axios.post(baseUrl, newColumn, authConfig(token))
    return response.data
}

const update = async (id, changes, token) => {
    const response = await axios.patch(`${baseUrl}/${id}`, changes, authConfig(token))
    return response.data
}

const remove = async (id, token) => {
    await axios.delete(`${baseUrl}/${id}`, authConfig(token))
}
export default { create, update, remove }