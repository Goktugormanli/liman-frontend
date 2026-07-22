import { useEffect, useState } from 'react';
import { portsApi } from '../services/api';
import PortForm from '../components/PortForm';

function PortsPage() {
    const [ports, setPorts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadPorts = async () => {
        try {
            setLoading(true);
            const response = await portsApi.getAll();
            setPorts(response.data);
            setError('');
        } catch (err) {
            console.error("Hata:", err);
            setError('Limanlar getirilemedi. Backend çalışıyor mu?');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadPorts();
    }, []);

    const handleCreate = async (newPort) => {
        try {
            await portsApi.create(newPort);
            loadPorts();
        } catch (err) {
            alert('Liman eklenirken bir hata oluştu.');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bu liman kaydını silmek istediğine emin misin?')) return;
        try {
            await portsApi.delete(id);
            loadPorts();
        } catch (err) {
            alert('Liman silinirken bir hata oluştu.');
        }
    };

    const tdStyle = { padding: '1rem', borderBottom: '1px solid #eee', color: '#444' };
    const thStyle = { padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#fff', background: '#2C5F2D' };

    return (
        <div>
            <h1 style={{ color: '#2C5F2D', marginBottom: '1.25rem' }}>⚓ Liman Yönetimi</h1>

            {error && (
                <div style={{ background: '#FF7E67', color: '#fff', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
                    {error}
                </div>
            )}

            <PortForm onSubmit={handleCreate} />

            <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 14px rgba(0,0,0,0.06)', background: '#fff' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr>
                            <th style={thStyle}>Liman Adı</th>
                            <th style={thStyle}>Ülke</th>
                            <th style={thStyle}>Şehir</th>
                            <th style={{ ...thStyle, textAlign: 'center' }}>İşlem</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="4" style={{ padding: '2rem', textAlign: 'center', fontWeight: 'bold' }}>
                                    Limanlar Yükleniyor... ⏳
                                </td>
                            </tr>
                        ) : ports.length === 0 ? (
                            <tr>
                                <td colSpan="4" style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
                                    Veritabanında henüz liman kaydı bulunmuyor.
                                </td>
                            </tr>
                        ) : (
                            ports.map((port) => (
                                <tr key={port.portId} style={{ transition: 'background 0.2s' }}
                                    onMouseEnter={e => e.currentTarget.style.background = '#f9fbf7'}
                                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                >
                                    <td style={{ ...tdStyle, fontWeight: '600', color: '#2C5F2D' }}>{port.name}</td>
                                    <td style={tdStyle}>{port.country}</td>
                                    <td style={tdStyle}>{port.city}</td>
                                    <td style={{ ...tdStyle, textAlign: 'center' }}>
                                        <button onClick={() => handleDelete(port.portId)} style={{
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

export default PortsPage;