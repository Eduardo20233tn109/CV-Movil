import axios from 'axios';

// Cambiar por la IP de tu máquina si usas dispositivo físico (ej: http://192.168.1.15:5000/api)
// Para emulador Android usa: http://10.0.2.2:5000/api
// Para simulador iOS usa: http://localhost:5000/api
const API_URL = 'http://192.168.0.166:5000/api'; 

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

export default apiClient;
