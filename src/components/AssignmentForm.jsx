import { useState, useEffect } from 'react';
import { shipsApi, crewApi } from '../services/api'; // Listeleri çekmek için API'leri ekledik

function AssignmentForm({ onSubmit }) {
    const [formData, setFormData] = useState({
        crewId: '',
        shipId: '',
        assignmentDate: ''
    });

    // Açılır listeler (dropdown) için verileri tutacağımız stateler
    const [ships, setShips] = useState([]);
    const [crews, setCrews] = useState([]);
    const [loadingLists, setLoadingLists] = useState(true);

    // Form ekrana ilk geldiğinde Gemi ve Personel listelerini API'den çek
    useEffect(() => {
        const fetchLists = async () => {
            try {
                setLoadingLists(true);
                // İki listeyi de aynı anda çekiyoruz
                const [shipsRes, crewsRes] = await Promise.all([
                    shipsApi.getAll(),
                    crewApi.getAll()
                ]);
                setShips(shipsRes.data);
                setCrews(crewsRes.data);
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
            crewId: parseInt(formData.crewId, 10),
            shipId: parseInt(formData.shipId, 10),
            assignmentDate: formData.assignmentDate
        };

        onSubmit(payload);

        setFormData({ crewId: '', shipId: '', assignmentDate: '' });
    };

    const inputStyle = {
        padding: '0.8rem',
        borderRadius: '8px',
        border: '1px solid #ddd',
        width: '100%',
        boxSizing: 'border-box',
        fontFamily: 'inherit',
        backgroundColor: '#fff' // Dropdown için beyaz arka plan eklendi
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

            {/* PERSONEL AÇILIR LİSTESİ */}
            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Personel Seç</label>
                <select name="crewId" value={formData.crewId} onChange={handleChange} style={inputStyle} required disabled={loadingLists}>
                    <option value="" disabled>
                        {loadingLists ? 'Yükleniyor...' : 'Kimi atayacaksın?'}
                    </option>
                    {crews.map(crew => (
                        <option key={crew.crewId} value={crew.crewId}>
                            {crew.firstName} {crew.lastName} - {crew.role}
                        </option>
                    ))}
                </select>
            </div>

            {/* GEMİ AÇILIR LİSTESİ */}
            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Gemi Seç</label>
                <select name="shipId" value={formData.shipId} onChange={handleChange} style={inputStyle} required disabled={loadingLists}>
                    <option value="" disabled>
                        {loadingLists ? 'Yükleniyor...' : 'Hangi gemiye?'}
                    </option>
                    {ships.map(ship => (
                        <option key={ship.id || ship.shipId} value={ship.id || ship.shipId}>
                            {ship.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* TARİH */}
            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>Atama Tarihi</label>
                <input type="date" name="assignmentDate" value={formData.assignmentDate} onChange={handleChange} style={inputStyle} required />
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
                🧭 {loadingLists ? 'Bekleniyor...' : 'Atama Yap'}
            </button>
        </form>
    );
}

export default AssignmentForm;