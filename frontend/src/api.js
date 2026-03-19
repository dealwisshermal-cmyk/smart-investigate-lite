import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export const createMessage = (data) => API.post('/messages', data);
export const getMessages = () => API.get('/messages');