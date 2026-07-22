import { useEffect, useState } from 'react';
import { visitsApi } from '../services/api';
import VisitForm from '../components/VisitForm';

function VisitsPage() {
    const [visits, setVisits] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadVisits = async () => {
        try {
            setLoading(true);
            const response = await visitsApi.getAll();
            setVisits(response.data);
            setError('');
        } catch (err) {
            console.error("Hata:", err);
            setError('Ziyaretler getirilemedi. Backend çalışıyor mu?');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadVisits();
    }, []);

    const handleCreate = async (newVisit) => {
        try {
            await visitsApi.create(newVisit);
            loadVisits();
        } catch (err) {
            alert('Ziyaret eklenirken bir hata oluştu.');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bu ziyaret kaydını silmek istediğine emin misin?')) return;
        try {
            await visitsApi.delete(id);
            loadVisits();
        } catch (err) {
            alert('Ziyaret silinirken bir hata oluştu.');
        }
    };

    // Tarihleri GG.AA.YYYY formatına çeviren yardımcı fonksiyon
    const formatDate = (dateString) => {
        if (!dateString) return '-';
        const date = new Date(dateString);
        return date.toLocaleDateString('tr-TR');
    };

    const tdStyle = { padding: '1rem', borderBottom: '1px solid #eee', color: '#444' };
    const thStyle = { padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#fff', background: '#2C5F2D' };

    return (
        <div>
            <h1 style={{ color: '#2C5F2D', marginBottom: '1.25rem' }}>⚓ Gemi Ziyaret Yönetimi</h1>

            {error && (
                <div style={{ background: '#FF7E67', color: '#fff', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
                    {error}
                </div>
            )}

            <VisitForm onSubmit={handleCreate} />

            <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 14px rgba(0,0,0,0.06)', background: '#fff' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr>
                            <th style={thStyle}>Gemi</th>
                            <th style={thStyle}>Liman</th>
                            <th style={thStyle}>Geliş Tarihi</th>
                            <th style={thStyle}>Gidiş Tarihi</th>
                            <th style={thStyle}>Amaç</th>
                            <th style={{ ...thStyle, textAlign: 'center' }}>İşlem</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="6" style={{ padding: '2rem', textAlign: 'center', fontWeight: 'bold' }}>
                                    Ziyaretler Yükleniyor... ⏳
                                </td>
                            </tr>
                        ) : visits.length === 0 ? (
                            <tr>
                                <td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
                                    Veritabanında henüz ziyaret kaydı bulunmuyor.
                                </td>
                            </tr>
                        ) : (
                            visits.map((visit) => (
                                <tr key={visit.visitId} style={{ transition: 'background 0.2s' }}
                                    onMouseEnter={e => e.currentTarget.style.background = '#f9fbf7'}
                                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                >
                                    {/* Backend eğer ship nesnesini dönüyorsa ismini, dönmüyorsa sadece ID'sini gösteririz */}
                                    <td style={{ ...tdStyle, fontWeight: '600', color: '#2C5F2D' }}>
                                        {visit.ship?.name || `Gemi ID: ${visit.shipId}`}
                                    </td>
                                    <td style={{ ...tdStyle, fontWeight: '600', color: '#555' }}>
                                        {visit.port?.name || `Liman ID: ${visit.portId}`}
                                    </td>
                                    <td style={tdStyle}>{formatDate(visit.arrivalDate)}</td>
                                    <td style={tdStyle}>{formatDate(visit.departureDate)}</td>
                                    <td style={tdStyle}>{visit.purpose || '-'}</td>
                                    <td style={{ ...tdStyle, textAlign: 'center' }}>
                                        <button onClick={() => handleDelete(visit.visitId)} style={{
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

export default VisitsPage;  