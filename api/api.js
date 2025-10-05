// api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://10.226.130.97/api/', // ganti sesuai API kamu
  timeout: 10000, // optional
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
