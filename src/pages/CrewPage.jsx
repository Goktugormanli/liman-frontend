import { useEffect, useState } from 'react';
import { crewApi } from '../services/api';
import CrewForm from '../components/CrewForm';

function CrewPage() {
    const [crews, setCrews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadCrews = async () => {
        try {
            setLoading(true);
            const response = await crewApi.getAll();
            setCrews(response.data);
            setError('');
        } catch (err) {
            console.error("Hata:", err);
            setError('Mürettebat listesi getirilemedi. Backend çalışıyor mu?');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCrews();
    }, []);

    const handleCreate = async (newCrew) => {
        try {
            await crewApi.create(newCrew);
            loadCrews();
        } catch (err) {
            alert('Personel eklenirken bir hata oluştu.');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bu personeli silmek istediğine emin misin?')) return;
        try {
            await crewApi.delete(id);
            loadCrews();
        } catch (err) {
            alert('Personel silinirken bir hata oluştu.');
        }
    };

    const tdStyle = { padding: '1rem', borderBottom: '1px solid #eee', color: '#444' };
    const thStyle = { padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#fff', background: '#2C5F2D' };

    return (
        <div>
            <h1 style={{ color: '#2C5F2D', marginBottom: '1.25rem' }}>👨‍✈️ Mürettebat Yönetimi</h1>

            {error && (
                <div style={{ background: '#FF7E67', color: '#fff', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
                    {error}
                </div>
            )}

            <CrewForm onSubmit={handleCreate} />

            <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 14px rgba(0,0,0,0.06)', background: '#fff' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr>
                            <th style={thStyle}>Ad Soyad</th>
                            <th style={thStyle}>E-Posta</th>
                            <th style={thStyle}>Görev</th>
                            <th style={thStyle}>Telefon No</th>
                            <th style={{ ...thStyle, textAlign: 'center' }}>İşlem</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', fontWeight: 'bold' }}>
                                    Personel Listesi Yükleniyor... ⏳
                                </td>
                            </tr>
                        ) : crews.length === 0 ? (
                            <tr>
                                <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
                                    Veritabanında henüz kayıtlı personel yok.
                                </td>
                            </tr>
                        ) : (
                            crews.map((crew) => (
                                <tr key={crew.crewId} style={{ transition: 'background 0.2s' }}
                                    onMouseEnter={e => e.currentTarget.style.background = '#f9fbf7'}
                                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                >
                                    <td style={{ ...tdStyle, fontWeight: '600', color: '#2C5F2D' }}>
                                        {crew.firstName} {crew.lastName}
                                    </td>
                                    <td style={tdStyle}>{crew.email}</td>
                                    <td style={tdStyle}>{crew.role}</td>
                                    <td style={tdStyle}>{crew.phoneNumber}</td>
                                    <td style={{ ...tdStyle, textAlign: 'center' }}>
                                        <button onClick={() => handleDelete(crew.crewId)} style={{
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

export default CrewPage;