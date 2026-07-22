import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Sidebar() {
    // Menünün açık/kapalı durumunu tutan state (Varsayılan olarak açık başlasın)
    const [isOpen, setIsOpen] = useState(true);
    // Şu an hangi sayfada olduğumuzu anlamak için location kancası
    const location = useLocation();

    // Menü elemanlarımızın listesi (Yeni Ana Sayfa ve Gemiler rotalarını ayarladık)
    const menuItems = [
        { path: '/', name: 'Ana Sayfa', icon: '🏠' },
        { path: '/ships', name: 'Gemiler', icon: '🚢' },
        { path: '/ports', name: 'Limanlar', icon: '⚓' },
        { path: '/crew', name: 'Mürettebat', icon: '👨‍✈️' },
        { path: '/visits', name: 'Ziyaretler', icon: '📋' },
        { path: '/cargoes', name: 'Yükler', icon: '📦' },
        { path: '/assignments', name: 'Atamalar', icon: '🧭' },
    ];

    return (
        <div style={{
            width: isOpen ? '260px' : '80px',
            background: '#2C5F2D',
            minHeight: '100vh',
            transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            color: '#fff',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '4px 0 20px rgba(0,0,0,0.15)',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            {/* Üst Kısım: Hamburger Menü ve Logo */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: isOpen ? 'space-between' : 'center',
                padding: '1.5rem',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                marginBottom: '1rem'
            }}>
                {isOpen && <span style={{ fontWeight: 'bold', fontSize: '1.2rem', letterSpacing: '0.5px' }}>🌊 Liman Takip</span>}
                <div
                    onClick={() => setIsOpen(!isOpen)}
                    style={{ cursor: 'pointer', fontSize: '1.5rem', lineHeight: '1' }}
                    title="Menüyü Daralt/Genişlet"
                >
                    ☰
                </div>
            </div>

            {/* Navigasyon Linkleri */}
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '0 0.8rem' }}>
                {menuItems.map((item) => {
                    // Eğer mevcut URL, menü item'ının yoluyla eşleşiyorsa aktif stili ver
                    const isActive = location.pathname === item.path;

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                padding: '0.8rem 1rem',
                                textDecoration: 'none',
                                color: isActive ? '#2C5F2D' : '#fff',
                                background: isActive ? '#F4F9EE' : 'transparent',
                                borderRadius: '12px',
                                transition: 'all 0.2s ease',
                                justifyContent: isOpen ? 'flex-start' : 'center',
                                gap: isOpen ? '1rem' : '0',
                                fontWeight: isActive ? '700' : '500'
                            }}
                            title={!isOpen ? item.name : ''} // Kapalıyken üzerine gelince isim yazsın
                        >
                            <span style={{ fontSize: '1.3rem', filter: isActive ? 'none' : 'grayscale(20%)' }}>
                                {item.icon}
                            </span>
                            {isOpen && <span style={{ whiteSpace: 'nowrap' }}>{item.name}</span>}
                        </Link>
                    )
                })}
            </nav>
        </div>
    );
}

export default Sidebar;