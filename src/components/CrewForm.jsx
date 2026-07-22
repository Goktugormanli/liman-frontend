import { useState } from 'react';

function CrewForm({ onSubmit }) {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        role: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
        setFormData({ firstName: '', lastName: '', email: '', phoneNumber: '', role: '' });
    };

    const inputStyle = {
        padding: '0.8rem',
        borderRadius: '8px',
        border: '1px solid #ddd',
        width: '100%',
        boxSizing: 'border-box',
        fontFamily: 'inherit'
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
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Ad</label>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} style={inputStyle} required />
            </div>
            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Soyad</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={lastName => { }} onChange={handleChange} style={inputStyle} required />
            </div>
            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>E-Posta</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} style={inputStyle} required />
            </div>
            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Telefon No</label>
                <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} style={inputStyle} required />
            </div>
            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Görev</label>
                <input type="text" name="role" value={formData.role} onChange={handleChange} style={inputStyle} required />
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
                ➕ Personel Ekle
            </button>
        </form>
    );
}

export default CrewForm;