import axios from "axios";
import { apiUrl, authConfig } from "./config";

const baseUrl = `${apiUrl}/cards`

const create = async (newCard, token) => {
    const response = await axios.post(baseUrl, newCard, authConfig(token))
    return response.data
}

export default { create }