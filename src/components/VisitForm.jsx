import { useState, useEffect } from 'react';
import { shipsApi, portsApi } from '../services/api';

function VisitForm({ onSubmit }) {
    // Backend'in beklediği modele (Swagger) göre state güncellendi
    const [formData, setFormData] = useState({
        shipId: '',
        portId: '',
        arrivalDate: '',
        departureDate: '',
        purpose: ''
    });

    const [ships, setShips] = useState([]);
    const [ports, setPorts] = useState([]);
    const [loadingLists, setLoadingLists] = useState(true);

    useEffect(() => {
        const fetchLists = async () => {
            try {
                setLoadingLists(true);
                const [shipsRes, portsRes] = await Promise.all([
                    shipsApi.getAll(),
                    portsApi.getAll()
                ]);
                setShips(shipsRes.data);
                setPorts(portsRes.data);
            } catch (error) {
                console.error("Listeler alınırken hata:", error);
            } finally {
                setLoadingLists(false);
            }
        };
        fetchLists();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const payload = {
            shipId: parseInt(formData.shipId, 10),
            portId: parseInt(formData.portId, 10),
            arrivalDate: formData.arrivalDate,
            departureDate: formData.departureDate,
            purpose: formData.purpose
        };

        onSubmit(payload);

        // Gönderdikten sonra formu temizle
        setFormData({ shipId: '', portId: '', arrivalDate: '', departureDate: '', purpose: '' });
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
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Gemi Seç</label>
                <select name="shipId" value={formData.shipId} onChange={handleChange} style={inputStyle} required disabled={loadingLists}>
                    <option value="" disabled>
                        {loadingLists ? 'Yükleniyor...' : 'Hangi gemi?'}
                    </option>
                    {ships.map(ship => (
                        <option key={ship.id || ship.shipId} value={ship.id || ship.shipId}>
                            {ship.name}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Liman Seç</label>
                <select name="portId" value={formData.portId} onChange={handleChange} style={inputStyle} required disabled={loadingLists}>
                    <option value="" disabled>
                        {loadingLists ? 'Yükleniyor...' : 'Hangi limana?'}
                    </option>
                    {ports.map(port => (
                        <option key={port.id || port.portId} value={port.id || port.portId}>
                            {port.name}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Geliş Tarihi</label>
                <input type="date" name="arrivalDate" value={formData.arrivalDate} onChange={handleChange} style={inputStyle} required />
            </div>

            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Gidiş Tarihi</label>
                <input type="date" name="departureDate" value={formData.departureDate} onChange={handleChange} style={inputStyle} required />
            </div>

            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Ziyaret Amacı</label>
                <input type="text" name="purpose" value={formData.purpose} onChange={handleChange} style={inputStyle} placeholder="Yük boşaltma, ikmal vb." />
            </div>

            <button type="submit" disabled={loadingLists} style={{
                background: loadingLists ? '#95a5a6' : '#2C5F2D',
                color: '#fff',
                border: 'none',
                padding: '0.8rem',
                borderRadius: '8px',
                cursor: loadingLists ? 'not-allowed' : 'pointer',
                fontWeight: 'bold',
                fontSize: '1rem',
                transition: 'background 0.2s'
            }}
                onMouseEnter={e => !loadingLists && (e.currentTarget.style.background = '#1e421f')}
                onMouseLeave={e => !loadingLists && (e.currentTarget.style.background = '#2C5F2D')}
            >
                ⚓ {loadingLists ? 'Bekleniyor...' : 'Ziyaret Ekle'}
            </button>
        </form>
    );
}

export default VisitForm;