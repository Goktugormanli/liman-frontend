import { useState, useEffect } from 'react';
import { shipsApi } from '../services/api'; // Gemi listesini çekmek için ekledik

function CargoForm({ onSubmit }) {
    const [formData, setFormData] = useState({
        description: '',
        cargoType: '',
        weightTon: '',
        shipId: ''
    });

    const [ships, setShips] = useState([]);
    const [loadingShips, setLoadingShips] = useState(true);

    // Form açıldığında gemileri API'den çek
    useEffect(() => {
        const fetchShips = async () => {
            try {
                setLoadingShips(true);
                const response = await shipsApi.getAll();
                setShips(response.data);
            } catch (error) {
                console.error("Gemiler alınırken hata:", error);
            } finally {
                setLoadingShips(false);
            }
        };
        fetchShips();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const payload = {
            ...formData,
            weightTon: parseFloat(formData.weightTon),
            shipId: parseInt(formData.shipId, 10)
        };

        onSubmit(payload);

        setFormData({ description: '', cargoType: '', weightTon: '', shipId: '' });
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
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Yük Adı / Tanımı</label>
                <input type="text" name="description" value={formData.description} onChange={handleChange} style={inputStyle} placeholder="Örn: Konteyner" required />
            </div>

            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Kargo Tipi</label>
                <input type="text" name="cargoType" value={formData.cargoType} onChange={handleChange} style={inputStyle} placeholder="Örn: Kuru Yük" required />
            </div>

            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Ağırlık (Ton)</label>
                <input type="number" step="0.01" name="weightTon" value={formData.weightTon} onChange={handleChange} style={inputStyle} placeholder="Örn: 2500" required />
            </div>

            {/* GEMİ SEÇME AÇILIR LİSTESİ */}
            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Taşıyan Gemi</label>
                <select name="shipId" value={formData.shipId} onChange={handleChange} style={inputStyle} required disabled={loadingShips}>
                    <option value="" disabled>
                        {loadingShips ? 'Yükleniyor...' : 'Hangi gemi taşıyor?'}
                    </option>
                    {ships.map(ship => (
                        <option key={ship.id || ship.shipId} value={ship.id || ship.shipId}>
                            {ship.name}
                        </option>
                    ))}
                </select>
            </div>

            <button type="submit" disabled={loadingShips} style={{
                background: loadingShips ? '#95a5a6' : '#2C5F2D',
                color: '#fff',
                border: 'none',
                padding: '0.8rem',
                borderRadius: '8px',
                cursor: loadingShips ? 'not-allowed' : 'pointer',
                fontWeight: 'bold',
                fontSize: '1rem',
                transition: 'background 0.2s'
            }}
                onMouseEnter={e => !loadingShips && (e.currentTarget.style.background = '#1e421f')}
                onMouseLeave={e => !loadingShips && (e.currentTarget.style.background = '#2C5F2D')}
            >
                📦 {loadingShips ? 'Bekleniyor...' : 'Yük Ekle'}
            </button>
        </form>
    );
}

export default CargoForm;