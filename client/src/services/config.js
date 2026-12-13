export const apiUrl = import.meta.env.VITE_API_URL

export const authConfig = (token) => ({
    headers: { Authorization: `Bearer ${token}` }
})