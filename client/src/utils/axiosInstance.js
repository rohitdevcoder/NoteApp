import axios from 'axios'
import { API_BASE_URL } from './constant'

const axiosInstance = axios.create({
    baseURL:API_BASE_URL,
    timeout: 10000, // 10 seconds timeout
    headers: {
        'Content-Type': 'application/json',
    },
})

export default axiosInstance