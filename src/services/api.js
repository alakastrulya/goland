import axios from "axios"

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  withCredentials: true, 
})

export async function getCsrfToken() {
  try {
    const response = await api.get("/csrf-token", { withCredentials: true })
    const token = response.data.csrfToken
    localStorage.setItem("csrfToken", token)
    api.defaults.headers.common["X-CSRF-Token"] = token
    return token
  } catch (err) {
    console.error("Failed to get CSRF token:", err)
    return null
  }
}

api.interceptors.request.use((config) => {
  const jwtToken = localStorage.getItem("token")
  const csrfToken = localStorage.getItem("csrfToken")

  if (csrfToken && ["post", "put", "delete"].includes(config.method?.toLowerCase())) {
    config.headers["X-CSRF-Token"] = csrfToken
  }
  if (jwtToken) {
    config.headers["Authorization"] = `Bearer ${jwtToken}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 403 && error.response?.data?.error?.includes("CSRF")) {
      await getCsrfToken()
      return api(error.config) 
    }
    return Promise.reject(error)
  }
)

// AUTH API
export const authAPI = {
  register: async (data) => {
    await getCsrfToken()
    return api.post("/auth/register", data)
  },
  login: async (data) => {
    await getCsrfToken()
    const resp = await api.post("/auth/login", data)

    const token = resp.data?.token || resp.data?.accessToken || resp.data?.data?.token
    if (token) {
      localStorage.setItem("token", token)
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`
    }
    return resp
  },
  logout: async () => {
    localStorage.removeItem("token")
    try {
      return await api.post("/auth/logout")
    } finally {
      delete api.defaults.headers.common["Authorization"]
    }
  },
  me: () => api.get("/auth/me"),
}

// HABIT API
export const habitAPI = {
  getAll: () => api.get("/habits"),
  getById: (id) => api.get(`/habits/${id}`),
  create: (habit) => api.post("/habits", habit),
  update: (id, habit) => api.put(`/habits/${id}`, habit),
  delete: (id) => api.delete(`/habits/${id}`),
  markCompleted: (id, date) => api.post(`/habits/${id}/complete`, { date }),
}

// ADMIN API 
export const adminAPI = {
  getAllUsers: () => api.get("/admin/users"),
  getUserById: (id) => api.get(`/admin/users/${id}`),
  createUser: (userData) => api.post("/admin/users", userData),
  updateUser: (id, userData) => api.put(`/admin/users/${id}`, userData),
  promoteUser: (id) => api.post(`/admin/promote/${id}`),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getLogs: () => api.get("/admin/logs"),
}

// LOG API
export const logAPI = {
  create: (logData) => api.post("/logs", logData),
}

export async function initializeCsrf() {
  await getCsrfToken()
}

export default api
