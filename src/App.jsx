import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ShipsPage from './pages/ShipsPage';
import PortsPage from './pages/PortsPage';
import CrewPage from './pages/CrewPage';
import VisitsPage from './pages/VisitsPage';
import CargoesPage from './pages/CargoesPage';
import AssignmentsPage from './pages/AssignmentsPage';
import Dashboard from './pages/Dashboard';


function App() {
  return (
    <BrowserRouter>
      {/* Tüm ekranı kaplayan, modern arkaplan ve flex yapısı */}
      <div style={{
        display: 'flex',
        minHeight: '100vh',
        background: '#f8fafc', // Daha modern ve elegant bir arka plan tonu
        fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
        color: '#1e293b'
      }}>

        {/* Sol Menü */}
        <Sidebar />

        {/* Sağ İçerik Alanı (Genişletilmiş padding ve akıcı kaydırma) */}
        <div style={{
          flex: 1,
          padding: '2.5rem 3.5rem',
          overflowY: 'auto',
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/ships" element={<ShipsPage />} />
            <Route path="/ports" element={<PortsPage />} />
            <Route path="/crew" element={<CrewPage />} />
            <Route path="/visits" element={<VisitsPage />} />
            <Route path="/cargoes" element={<CargoesPage />} />
            <Route path="/assignments" element={<AssignmentsPage />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;