import { useState } from 'react';

function ShipForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    imo: '',
    type: '',
    flag: '',
    yearBuilt: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      yearBuilt: formData.yearBuilt ? parseInt(formData.yearBuilt, 10) : null
    };

    onSubmit(payload);
    setFormData({ name: '', imo: '', type: '', flag: '', yearBuilt: '' });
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
      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
      gap: '1rem',
      alignItems: 'end'
    }}>
      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Gemi Adı</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} style={inputStyle} placeholder="Örn: Marmara Star" required />
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>IMO Numarası</label>
        <input type="text" name="imo" value={formData.imo} onChange={handleChange} style={inputStyle} placeholder="Örn: 9876543" required />
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Gemi Tipi</label>
        <input type="text" name="type" value={formData.type} onChange={handleChange} style={inputStyle} placeholder="Örn: Konteyner" required />
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Bayrak (Ülke)</label>
        <input type="text" name="flag" value={formData.flag} onChange={handleChange} style={inputStyle} placeholder="Örn: TR" required />
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>İnşa Yılı</label>
        <input type="number" name="yearBuilt" value={formData.yearBuilt} onChange={handleChange} style={inputStyle} placeholder="Örn: 2018" required />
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
        🚢 Gemi Ekle
      </button>
    </form>
  );
}

export default ShipForm;