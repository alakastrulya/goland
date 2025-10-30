import axios from "axios"

const API_BASE_URL = "http://localhost:8080/api"
const API_URL = "http://localhost:5000/api/admin" // замени на свой backend

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error Details:", {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      message: error.message,
      data: error.response?.data,
    })

    if (error.response?.status === 401) {
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      window.location.href = "/login"
    }
    return Promise.reject(error)
  },
)

export const habitAPI = {
  getAll: () => api.get("/habits"),
  getById: (id) => api.get(`/habits/${id}`),
  create: (habit) => api.post("/habits", habit),
  update: (id, habit) => api.put(`/habits/${id}`, habit),
  delete: (id) => api.delete(`/habits/${id}`),
  markCompleted: (habitId, date) =>
    api.post(`/habits/${habitId}/complete`, {
      date: date || new Date().toISOString(),
    }),
}

export const authAPI = {
  login: (username, password) => api.post("/auth/login", { username, password }),
  register: (userData) => api.post("/auth/register", userData),
}

export const adminAPI = {
  getUsers: () => axios.get(`${API_URL}/users`),
  updateUserRole: (userId, role) => axios.put(`${API_URL}/users/${userId}`, { role }),
  deleteUser: (userId) => axios.delete(`${API_URL}/users/${userId}`),
  getLogs: () => axios.get(`${API_URL}/logs`),
  filterLogs: (filters) => axios.post(`${API_URL}/logs/filter`, filters),
}

export default api
