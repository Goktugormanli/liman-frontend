import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ShipsPage from './pages/ShipsPage'
import PortsPage from './pages/PortsPage'

function App() {
  return (
    <BrowserRouter>
      <div
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(180deg, #F4F9EE 0%, #EAF3DE 100%)',
          fontFamily: "'Segoe UI', system-ui, sans-serif",
          padding: '2rem 1rem',
        }}
      >
        <div
          style={{
            maxWidth: '960px',
            margin: '0 auto',
            background: '#FBFDF8',
            borderRadius: '28px',
            padding: '1.75rem 2rem 2.5rem',
            boxShadow: '0 20px 50px rgba(44, 95, 45, 0.10)',
          }}
        >
          <Navbar />
          <Routes>
            <Route path="/" element={<ShipsPage />} />
            <Route path="/ports" element={<PortsPage />} />
            {/* Sırada: /crew, /visits, /cargoes, /assignments
                Her biri için PortsPage + PortForm kalıbını kopyala,
                emoji ve renkleri o modüle göre uyarlayabilirsin
                (örn. Mürettebat için 👨‍✈️, Yükler için 📦 zaten Navbar'da tanımlı). */}
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App