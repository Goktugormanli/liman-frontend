import { useEffect, useState } from 'react'
import { portsApi } from '../services/api'
import PortForm from '../components/PortForm'

function PortsPage() {
    const [ports, setPorts] = useState([])
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(true)

    const loadPorts = async () => {
        try {
            setLoading(true)
            const response = await portsApi.getAll()
            setPorts(response.data)
            setError('')
        } catch (err) {
            setError('Limanlar yüklenirken bir sorun oluştu. Backend çalışıyor mu? 🔌')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { loadPorts() }, [])

    const handleCreate = async (port) => {
        try {
            await portsApi.create(port)
            loadPorts()
        } catch (err) {
            setError('Liman eklenirken bir hata oluştu.')
        }
    }

    const handleDelete = async (id) => {
        if (!confirm('Bu limanı silmek istediğine emin misin?')) return
        await portsApi.delete(id)
        loadPorts()
    }

    return (
        <div>
            <h1 style={{ color: '#2C5F2D', marginBottom: '1.25rem' }}>⚓ Liman Yönetimi</h1>

            {error && (
                <p style={{ color: '#fff', background: '#E64833', padding: '0.7rem 1rem', borderRadius: '12px' }}>
                    {error}
                </p>
            )}

            <PortForm onSubmit={handleCreate} />

            {loading ? (
                <p style={{ color: '#2C5F2D', fontWeight: 600 }}>Yükleniyor... 🌊</p>
            ) : ports.length === 0 ? (
                <p style={{ color: '#888' }}>Henüz liman eklenmemiş. Yukarıdan ilk limanı ekleyebilirsin! ✨</p>
            ) : (
                <div style={{ display: 'grid', gap: '0.85rem' }}>
                    {ports.map((port) => (
                        <div
                            key={port.portId}
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                background: '#fff',
                                padding: '1rem 1.25rem',
                                borderRadius: '16px',
                                borderLeft: '6px solid #2C5F2D',
                                boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
                                transition: 'box-shadow 0.2s ease, transform 0.2s ease',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.boxShadow = '0 10px 24px rgba(44, 95, 45, 0.18)'
                                e.currentTarget.style.transform = 'translateY(-2px)'
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,0,0,0.06)'
                                e.currentTarget.style.transform = 'translateY(0)'
                            }}
                        >
                            <div>
                                <div style={{ fontWeight: 700, color: '#2C5F2D', fontSize: '1.05rem' }}>
                                    ⚓ {port.name}
                                </div>
                                <div style={{ color: '#666', fontSize: '0.9rem' }}>
                                    {port.city ? `${port.city}, ` : ''}{port.country || '—'}
                                </div>
                            </div>

                            <button
                                onClick={() => handleDelete(port.portId)}
                                style={{
                                    border: 'none',
                                    borderRadius: '999px',
                                    padding: '0.5rem 1rem',
                                    color: '#fff',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    background: '#FF7E67',
                                    transition: 'transform 0.15s ease',
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
                                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                            >
                                🗑️ Sil
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default PortsPage