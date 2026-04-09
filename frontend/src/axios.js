import axios from 'axios';
const baseURL = (import.meta.env.VITE_API_BASE_URL || '/api').trim();
const instance = axios.create({
    baseURL,
});
instance.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = token;
    }
    return config;
});
export default instance;
