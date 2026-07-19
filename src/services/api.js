import axios from 'axios'

const api = axios.create({
  baseURL: 'https://localhost:7000/api', // kendi backend portunla güncel tutmayı unutma
})

export const portsApi = {
  getAll: () => api.get('/ports'),
  getById: (id) => api.get(`/ports/${id}`),
  create: (port) => api.post('/ports', port),
  update: (id, port) => api.put(`/ports/${id}`, port),
  delete: (id) => api.delete(`/ports/${id}`),
}

export default api