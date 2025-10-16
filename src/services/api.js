import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

// Создаем экземпляр axios с базовыми настройками
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Интерцептор для обработки ошибок
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// CRUD операции для привычек
export const habitAPI = {
  // Получить все привычки
  getAll: () => api.get('/habits'),
  
  // Получить привычку по ID
  getById: (id) => api.get(`/habits/${id}`),
  
  // Создать новую привычку
  create: (habit) => api.post('/habits', habit),
  
  // Обновить привычку
  update: (id, habit) => api.put(`/habits/${id}`, habit),
  
  // Удалить привычку
  delete: (id) => api.delete(`/habits/${id}`),
  
  // Отметить выполнение привычки
  markCompleted: (id, date) => api.post(`/habits/${id}/complete`, { date }),
};

export default api;