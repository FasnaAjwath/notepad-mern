import axios from 'axios'

const baseURL = (
  import.meta.env.VITE_API_URL || 'https://notepad-mern-fq85.onrender.com'
).replace(/\/+$/, '')

const api = axios.create({
  baseURL,
})

export default api