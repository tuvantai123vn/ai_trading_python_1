import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:4000'
});

export function setToken(token) {
  api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

export default api;
