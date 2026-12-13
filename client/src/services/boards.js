import axios from "axios";
import { apiUrl, authConfig } from "./config";

const baseUrl = `${apiUrl}/boards`

const getAll = async (token) => {
    const response = await axios.get(baseUrl, authConfig(token))
    return response.data
}

const getOne = async (id, token) => {
    const response = await axios.get(`${baseUrl}/${id}`, authConfig(token))
    return response.data
}

const create = async(title, token) => {
    const response = await axios.post(baseUrl, { title }, authConfig(token))
    return response.data
}

const remove = async (id, token) => {
    await axios.delete(`${baseUrl}/${id}`, authConfig(token))
}

export default { getAll, getOne, create, remove}