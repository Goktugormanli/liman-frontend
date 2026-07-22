import { useState } from 'react';

function PortForm({ onSubmit }) {
    const [formData, setFormData] = useState({
        name: '',
        country: '',
        city: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
        setFormData({ name: '', country: '', city: '' });
    };

    const inputStyle = {
        padding: '0.8rem',
        borderRadius: '8px',
        border: '1px solid #ddd',
        width: '100%',
        boxSizing: 'border-box',
        fontFamily: 'inherit',
        backgroundColor: '#fff'
    };

    return (
        <form onSubmit={handleSubmit} style={{
            background: '#fff',
            padding: '1.5rem',
            borderRadius: '16px',
            marginBottom: '2rem',
            boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            alignItems: 'end'
        }}>
            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Liman Adı</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} style={inputStyle} placeholder="Örn: Ambarlı Limanı" required />
            </div>

            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Ülke</label>
                <input type="text" name="country" value={formData.country} onChange={handleChange} style={inputStyle} placeholder="Örn: Türkiye" required />
            </div>

            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Şehir</label>
                <input type="text" name="city" value={formData.city} onChange={handleChange} style={inputStyle} placeholder="Örn: İstanbul" required />
            </div>

            <button type="submit" style={{
                background: '#2C5F2D',
                color: '#fff',
                border: 'none',
                padding: '0.8rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '1rem',
                transition: 'background 0.2s'
            }}
                onMouseEnter={e => e.currentTarget.style.background = '#1e421f'}
                onMouseLeave={e => e.currentTarget.style.background = '#2C5F2D'}
            >
                ⚓ Liman Ekle
            </button>
        </form>
    );
}

export default PortForm;