import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
})

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  response => response,
  error => {
    const { config, response } = error;
    if (
      response &&
      response.status === 401 &&
      !config.url.includes('/auth/login') &&
      !config.url.includes('/auth/register') &&
      !config.url.includes('/chat/message') &&
      !config.url.includes('/chat/conversation')
    ) {
      localStorage.removeItem('token');
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);


export default api
