import { useEffect, useState } from 'react';
import { cargoesApi } from '../services/api';
import CargoForm from '../components/CargoForm';

function CargoesPage() {
    const [cargoes, setCargoes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadCargoes = async () => {
        try {
            setLoading(true);
            const response = await cargoesApi.getAll();
            setCargoes(response.data);
            setError('');
        } catch (err) {
            console.error("Hata:", err);
            setError('Yükler getirilemedi. Backend çalışıyor mu?');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCargoes();
    }, []);

    const handleCreate = async (newCargo) => {
        try {
            await cargoesApi.create(newCargo);
            loadCargoes();
        } catch (err) {
            alert('Yük eklenirken bir hata oluştu.');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bu yük kaydını silmek istediğine emin misin?')) return;
        try {
            await cargoesApi.delete(id);
            loadCargoes();
        } catch (err) {
            alert('Yük silinirken bir hata oluştu.');
        }
    };

    const tdStyle = { padding: '1rem', borderBottom: '1px solid #eee', color: '#444' };
    const thStyle = { padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#fff', background: '#2C5F2D' };

    return (
        <div>
            <h1 style={{ color: '#2C5F2D', marginBottom: '1.25rem' }}>📦 Yük (Kargo) Yönetimi</h1>

            {error && (
                <div style={{ background: '#FF7E67', color: '#fff', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
                    {error}
                </div>
            )}

            <CargoForm onSubmit={handleCreate} />

            <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 14px rgba(0,0,0,0.06)', background: '#fff' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr>
                            <th style={thStyle}>Yük Tanımı</th>
                            <th style={thStyle}>Tip</th>
                            <th style={thStyle}>Ağırlık (Ton)</th>
                            <th style={thStyle}>Taşıyan Gemi</th>
                            <th style={{ ...thStyle, textAlign: 'center' }}>İşlem</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', fontWeight: 'bold' }}>
                                    Yükler Yükleniyor... ⏳
                                </td>
                            </tr>
                        ) : cargoes.length === 0 ? (
                            <tr>
                                <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
                                    Veritabanında henüz hiç yük kaydı yok.
                                </td>
                            </tr>
                        ) : (
                            cargoes.map((cargo) => (
                                <tr key={cargo.cargoId} style={{ transition: 'background 0.2s' }}
                                    onMouseEnter={e => e.currentTarget.style.background = '#f9fbf7'}
                                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                >
                                    <td style={{ ...tdStyle, fontWeight: '600', color: '#2C5F2D' }}>{cargo.description}</td>
                                    <td style={tdStyle}>{cargo.cargoType}</td>
                                    <td style={{ ...tdStyle, fontWeight: '600' }}>{cargo.weightTon}</td>
                                    <td style={tdStyle}>
                                        {cargo.ship?.name || `Gemi ID: ${cargo.shipId}`}
                                    </td>
                                    <td style={{ ...tdStyle, textAlign: 'center' }}>
                                        <button onClick={() => handleDelete(cargo.cargoId)} style={{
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

export default CargoesPage;