import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
// Tüm API'lerimizi içeri aktarıyoruz
import { shipsApi, portsApi, cargoesApi, crewApi, visitsApi } from '../services/api';

function Dashboard() {
    const [stats, setStats] = useState([]);
    const [recentVisits, setRecentVisits] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadDashboardData = async () => {
        try {
            setLoading(true);

            // Promise.all kullanarak tüm verilere AYNI ANDA istek atıyoruz (bekleme süresini 5 kat azaltır)
            const [shipsRes, portsRes, cargoesRes, crewRes, visitsRes] = await Promise.all([
                shipsApi.getAll().catch(() => ({ data: [] })), // Hata olursa sistemi çökertme, boş dizi dön
                portsApi.getAll().catch(() => ({ data: [] })),
                cargoesApi.getAll().catch(() => ({ data: [] })),
                crewApi.getAll().catch(() => ({ data: [] })),
                visitsApi.getAll().catch(() => ({ data: [] }))
            ]);

            // 1. Toplam Gemi ve Liman Sayısı (Sadece dizinin uzunluğunu alıyoruz)
            const totalShips = shipsRes.data.length;
            const totalPorts = portsRes.data.length;
            const totalCrew = crewRes.data.length;

            // 2. Taşınan Toplam Yük (Kargoların weightTon değerlerini alt alta topluyoruz)
            // reduce fonksiyonu, dizideki tüm weightTon değerlerini toplar.
            const totalCargoWeight = cargoesRes.data.reduce((sum, cargo) => sum + (cargo.weightTon || 0), 0);

            // 3. Ekrana Basılacak İstatistik Kartlarını Güncelliyoruz
            setStats([
                { id: 1, title: 'Toplam Gemi', value: totalShips.toString(), icon: '🚢', path: '/ships', color: '#3498db' },
                { id: 2, title: 'Kayıtlı Liman', value: totalPorts.toString(), icon: '⚓', path: '/ports', color: '#2ecc71' },
                // toLocaleString() ile 45000 sayısını 45.000 formatına çeviriyoruz
                { id: 3, title: 'Taşınan Yük (Ton)', value: totalCargoWeight.toLocaleString('tr-TR'), icon: '📦', path: '/cargoes', color: '#f39c12' },
                { id: 4, title: 'Aktif Personel', value: totalCrew.toString(), icon: '👨‍✈️', path: '/crew', color: '#9b59b6' }
            ]);

            // 4. Son Ziyaretler Tablosu (Sadece son eklenen 5 ziyareti alıyoruz)
            // Not: Backend'den ship ve port isimleri gelmiyorsa şimdilik ID'lerini gösteriyoruz.
            const recent = visitsRes.data.slice(-5).reverse().map((visit, index) => ({
                id: visit.visitId || index,
                shipName: visit.ship?.name || `Gemi ID: ${visit.shipId}`,
                portName: visit.port?.name || `Liman ID: ${visit.portId}`,
                status: 'Sistemde', // Swagger'da durum alanı olmadığı için sabit yazdık
                color: '#3498db'
            }));

            setRecentVisits(recent);
            setError('');

        } catch (error) {
            console.error("Dashboard verileri çekilirken hata oluştu:", error);
            setError('Veriler çekilirken bir sorun oluştu.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDashboardData();
    }, []);

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', color: '#2C5F2D', fontSize: '1.5rem', fontWeight: 'bold' }}>
                ⏳ Sistem Özeti Yükleniyor...
            </div>
        );
    }

    return (
        <div>
            {/* Üst Başlık */}
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ color: '#2C5F2D', marginBottom: '0.5rem', fontSize: '2rem' }}>📊 Sistem Özeti</h1>
                <p style={{ color: '#666', fontSize: '1.05rem' }}>Liman ve Gemi Takip Sistemine hoş geldin. İşte anlık durum:</p>
            </div>

            {error && (
                <div style={{ background: '#FF7E67', color: '#fff', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
                    {error}
                </div>
            )}

            {/* İstatistik Kartları Grid Yapısı */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1.5rem',
                marginBottom: '3rem'
            }}>
                {stats.map(stat => (
                    <div key={stat.id} className="glass-card" style={{
                        padding: '1.5rem',
                        borderRadius: '20px',
                        background: 'rgba(255, 255, 255, 0.75)', // Yarı şeffaf cam arka planı
                        backdropFilter: 'blur(10px)',            // Arkasını bulanıklaştırma efekti
                        boxShadow: '0 10px 30px rgba(44, 95, 45, 0.08)',
                        display: 'flex',
                        flexDirection: 'column',
                        position: 'relative',
                        overflow: 'hidden',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                    }}

                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px)';
                            e.currentTarget.style.boxShadow = '0 15px 35px rgba(44, 95, 45, 0.12)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 10px 30px rgba(44, 95, 45, 0.08)';
                        }}
                    >
                        {/* Arka plan süsleme ikonu */}
                        <div style={{
                            position: 'absolute',
                            right: '-10px',
                            bottom: '-20px',
                            fontSize: '6rem',
                            opacity: '0.05',
                            transform: 'rotate(-15deg)'
                        }}>
                            {stat.icon}
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                            <div style={{
                                background: `${stat.color}15`,
                                color: stat.color,
                                width: '50px',
                                height: '50px',
                                borderRadius: '14px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.5rem'
                            }}>
                                {stat.icon}
                            </div>
                            <span style={{ color: '#888', fontWeight: '600', fontSize: '0.95rem' }}>{stat.title}</span>
                        </div>

                        <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#2C5F2D', marginBottom: '1rem' }}>
                            {stat.value}
                        </div>

                        <Link to={stat.path} style={{
                            textDecoration: 'none',
                            color: stat.color,
                            fontWeight: '600',
                            fontSize: '0.9rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            marginTop: 'auto'
                        }}>
                            Detayları Gör →
                        </Link>
                    </div>
                ))}
            </div>

            {/* Alt Kısım: Hızlı Bakış Tablosu */}
            <div style={{
                background: '#fff',
                padding: '2rem',
                borderRadius: '24px',
                boxShadow: '0 10px 30px rgba(44, 95, 45, 0.05)'
            }}>
                <h2 style={{ color: '#2C5F2D', marginBottom: '1.5rem', fontSize: '1.3rem' }}>⚡ Son Ziyaretler (Veritabanından)</h2>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr>
                            <th style={{ padding: '1rem', borderBottom: '2px solid #EAF3DE', color: '#888' }}>Gemi</th>
                            <th style={{ padding: '1rem', borderBottom: '2px solid #EAF3DE', color: '#888' }}>Liman</th>
                            <th style={{ padding: '1rem', borderBottom: '2px solid #EAF3DE', color: '#888' }}>Durum</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentVisits.length === 0 ? (
                            <tr>
                                <td colSpan="3" style={{ padding: '1rem', textAlign: 'center', color: '#888' }}>Henüz sistemde ziyaret kaydı yok.</td>
                            </tr>
                        ) : (
                            recentVisits.map((visit) => (
                                <tr key={visit.id}>
                                    <td style={{ padding: '1rem', borderBottom: '1px solid #f5f5f5', fontWeight: '600' }}>{visit.shipName}</td>
                                    <td style={{ padding: '1rem', borderBottom: '1px solid #f5f5f5' }}>{visit.portName}</td>
                                    <td style={{ padding: '1rem', borderBottom: '1px solid #f5f5f5' }}>
                                        <span style={{ background: visit.color, color: '#fff', padding: '0.3rem 0.6rem', borderRadius: '6px', fontSize: '0.85rem' }}>
                                            {visit.status}
                                        </span>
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

export default Dashboard;