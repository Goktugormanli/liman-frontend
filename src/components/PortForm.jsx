import { useState } from 'react'

const inputStyle = {
    padding: '0.7rem 1rem',
    borderRadius: '12px',
    border: '2px solid #97BC62',
    outline: 'none',
    fontSize: '0.95rem',
    marginRight: '0.6rem',
    marginBottom: '0.6rem',
    transition: 'box-shadow 0.15s ease, border-color 0.15s ease',
}

function PortForm({ onSubmit }) {
    const [form, setForm] = useState({ name: '', country: '', city: '' })
    const [validationError, setValidationError] = useState('')

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleFocus = (e) => {
        e.target.style.boxShadow = '0 0 0 4px rgba(151, 188, 98, 0.35)'
        e.target.style.borderColor = '#2C5F2D'
    }
    const handleBlur = (e) => {
        e.target.style.boxShadow = 'none'
        e.target.style.borderColor = '#97BC62'
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!form.name.trim()) {
            setValidationError('Liman adı zorunludur. 🚫')
            return
        }
        setValidationError('')
        onSubmit(form)
        setForm({ name: '', country: '', city: '' })
    }

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                background: '#FFFFFF',
                padding: '1.25rem',
                borderRadius: '20px',
                boxShadow: '0 6px 20px rgba(44, 95, 45, 0.12)',
                marginBottom: '1.5rem',
            }}
        >
            <h3 style={{ margin: '0 0 1rem', color: '#2C5F2D' }}>⚓ Yeni Liman Ekle</h3>

            {validationError && (
                <p style={{ color: '#E64833', fontWeight: 600 }}>{validationError}</p>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                <input
                    name="name" placeholder="Liman Adı" value={form.name} onChange={handleChange}
                    onFocus={handleFocus} onBlur={handleBlur} style={inputStyle}
                />
                <input
                    name="country" placeholder="Ülke" value={form.country} onChange={handleChange}
                    onFocus={handleFocus} onBlur={handleBlur} style={inputStyle}
                />
                <input
                    name="city" placeholder="Şehir" value={form.city} onChange={handleChange}
                    onFocus={handleFocus} onBlur={handleBlur} style={inputStyle}
                />
            </div>

            <button
                type="submit"
                style={{
                    padding: '0.7rem 1.6rem',
                    borderRadius: '999px',
                    border: 'none',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    cursor: 'pointer',
                    background: 'linear-gradient(120deg, #FF7E67 0%, #E64833 100%)',
                    boxShadow: '0 6px 16px rgba(230, 72, 51, 0.4)',
                    transition: 'transform 0.15s ease, box-shadow 0.15s ease',
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.06)'
                    e.currentTarget.style.boxShadow = '0 8px 22px rgba(230, 72, 51, 0.55)'
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)'
                    e.currentTarget.style.boxShadow = '0 6px 16px rgba(230, 72, 51, 0.4)'
                }}
            >
                ➕ Ekle
            </button>
        </form>
    )
}

export default PortForm