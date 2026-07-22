import { useEffect, useState } from 'react';
import { shipsApi } from '../services/api';
import ShipForm from '../components/ShipForm';

function ShipsPage() {
  const [ships, setShips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadShips = async () => {
    try {
      setLoading(true);
      const response = await shipsApi.getAll();
      setShips(response.data);
      setError('');
    } catch (err) {
      console.error("Hata:", err);
      setError('Gemiler getirilemedi. Backend çalışıyor mu?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadShips();
  }, []);

  const handleCreate = async (newShip) => {
    try {
      await shipsApi.create(newShip);
      loadShips();
    } catch (err) {
      alert('Gemi eklenirken bir hata oluştu.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bu gemi kaydını silmek istediğine emin misin?')) return;
    try {
      await shipsApi.delete(id);
      loadShips();
    } catch (err) {
      alert('Gemi silinirken bir hata oluştu.');
    }
  };

  const tdStyle = { padding: '1rem', borderBottom: '1px solid #eee', color: '#444' };
  const thStyle = { padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#fff', background: '#2C5F2D' };

  return (
    <div>
      <h1 style={{ color: '#2C5F2D', marginBottom: '1.25rem' }}>🚢 Gemi Yönetimi</h1>

      {error && (
        <div style={{ background: '#FF7E67', color: '#fff', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
          {error}
        </div>
      )}

      <ShipForm onSubmit={handleCreate} />

      <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 14px rgba(0,0,0,0.06)', background: '#fff' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr>
              <th style={thStyle}>Gemi Adı</th>
              <th style={thStyle}>IMO No</th>
              <th style={thStyle}>Tip</th>
              <th style={thStyle}>Bayrak</th>
              <th style={thStyle}>İnşa Yılı</th>
              <th style={{ ...thStyle, textAlign: 'center' }}>İşlem</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" style={{ padding: '2rem', textAlign: 'center', fontWeight: 'bold' }}>
                  Gemiler Yükleniyor... ⏳
                </td>
              </tr>
            ) : ships.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
                  Veritabanında henüz gemi kaydı bulunmuyor.
                </td>
              </tr>
            ) : (
              ships.map((ship) => (
                <tr key={ship.shipId || ship.id} style={{ transition: 'background 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#f9fbf7'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ ...tdStyle, fontWeight: '600', color: '#2C5F2D' }}>{ship.name}</td>
                  <td style={tdStyle}>{ship.imo}</td>
                  <td style={tdStyle}>{ship.type}</td>
                  <td style={tdStyle}>{ship.flag}</td>
                  <td style={tdStyle}>{ship.yearBuilt}</td>
                  <td style={{ ...tdStyle, textAlign: 'center' }}>
                    <button onClick={() => handleDelete(ship.shipId || ship.id)} style={{
                      background: '#FF7E67',
                      color: '#fff',
                      border: 'none',
                      padding: '0.4rem 0.8rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: '600'
                    }}>
                      Sil
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ShipsPage;