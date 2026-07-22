import axios from 'axios';

// 1. Ana Garsonumuzu (Axios instance) oluşturuyoruz
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Backend portun
  headers: {
    'Content-Type': 'application/json'
  }
});

// --- 1. GEMİLER ---
export const shipsApi = {
  getAll: () => api.get('/Ships'),
  getById: (id) => api.get(`/Ships/${id}`),
  create: (ship) => api.post('/Ships', ship),
  update: (id, ship) => api.put(`/Ships/${id}`, ship),
  delete: (id) => api.delete(`/Ships/${id}`)
};

// --- 2. LİMANLAR ---
export const portsApi = {
  getAll: () => api.get('/Ports'),
  getById: (id) => api.get(`/Ports/${id}`),
  create: (port) => api.post('/Ports', port),
  update: (id, port) => api.put(`/Ports/${id}`, port),
  delete: (id) => api.delete(`/Ports/${id}`)
};

// --- 3. MÜRETTEBAT (İsim düzeltildi: CrewMembers) ---
export const crewApi = {
  getAll: () => api.get('/CrewMembers'),
  getById: (id) => api.get(`/CrewMembers/${id}`),
  create: (crewMember) => api.post('/CrewMembers', crewMember),
  update: (id, crewMember) => api.put(`/CrewMembers/${id}`, crewMember),
  delete: (id) => api.delete(`/CrewMembers/${id}`)
};

// --- 4. YÜKLER (İsim düzeltildi: Cargoes) ---
export const cargoesApi = {
  getAll: () => api.get('/Cargoes'),
  getById: (id) => api.get(`/Cargoes/${id}`),
  create: (cargo) => api.post('/Cargoes', cargo),
  update: (id, cargo) => api.put(`/Cargoes/${id}`, cargo),
  delete: (id) => api.delete(`/Cargoes/${id}`)
};

// --- 5. ATAMALAR (İsim düzeltildi: ShipCrewAssignments) ---
export const assignmentsApi = {
  getAll: () => api.get('/ShipCrewAssignments'),
  getById: (id) => api.get(`/ShipCrewAssignments/${id}`),
  create: (assignment) => api.post('/ShipCrewAssignments', assignment),
  update: (id, assignment) => api.put(`/ShipCrewAssignments/${id}`, assignment),
  delete: (id) => api.delete(`/ShipCrewAssignments/${id}`)
};

// --- 6. ZİYARETLER (İsim düzeltildi: ShipVisits) ---
export const visitsApi = {
  getAll: () => api.get('/ShipVisits'),
  getById: (id) => api.get(`/ShipVisits/${id}`),
  create: (visit) => api.post('/ShipVisits', visit),
  update: (id, visit) => api.put(`/ShipVisits/${id}`, visit),
  delete: (id) => api.delete(`/ShipVisits/${id}`)
};

// --- 7. DASHBOARD (Bu kısımlar C# tarafında yazılana kadar bekleyecek) ---
export const dashboardApi = {
  getStats: () => api.get('/Dashboard/stats'),
  getRecentVisits: () => api.get('/Dashboard/recent-visits')
};

export default api;