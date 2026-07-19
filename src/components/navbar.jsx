import { NavLink } from 'react-router-dom'

const navItems = [
    { to: '/', label: 'Gemiler', emoji: '🚢', end: true },
    { to: '/ports', label: 'Limanlar', emoji: '⚓' },
    { to: '/crew', label: 'Mürettebat', emoji: '👨‍✈️' },
    { to: '/visits', label: 'Ziyaretler', emoji: '📋' },
    { to: '/cargoes', label: 'Yükler', emoji: '📦' },
    { to: '/assignments', label: 'Atamalar', emoji: '🧭' },
]

function Navbar() {
    return (
        <nav
            style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                padding: '1rem 1.25rem',
                borderRadius: '20px',
                marginBottom: '2rem',
                background: 'linear-gradient(120deg, #2C5F2D 0%, #97BC62 100%)',
                boxShadow: '0 8px 24px rgba(44, 95, 45, 0.35)',
            }}
        >
            {navItems.map((item) => (
                <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    style={({ isActive }) => ({
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        padding: '0.5rem 1rem',
                        borderRadius: '999px',
                        textDecoration: 'none',
                        fontWeight: 600,
                        fontSize: '0.92rem',
                        color: isActive ? '#2C5F2D' : '#FFFFFF',
                        background: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.12)',
                        boxShadow: isActive ? '0 4px 12px rgba(0,0,0,0.15)' : 'none',
                        transition: 'transform 0.15s ease, background 0.15s ease',
                    })}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px) scale(1.04)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0) scale(1)')}
                >
                    <span>{item.emoji}</span>
                    <span>{item.label}</span>
                </NavLink>
            ))}
        </nav>
    )
}

export default Navbar