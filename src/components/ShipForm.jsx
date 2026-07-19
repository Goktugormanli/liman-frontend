import { useState } from 'react'

function ShipForm({ onSubmit }) {
  const [form, setForm] = useState({ name: '', imo: '', type: '', flag: '', yearBuilt: '' })
  const [validationError, setValidationError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Basit zorunlu alan kontrolü - backend'deki [Required] validasyonlarının frontend karşılığı
    if (!form.name.trim() || !form.imo.trim()) {
      setValidationError('Gemi adı ve IMO numarası zorunludur.')
      return
    }

    setValidationError('')
    onSubmit({
      name: form.name,
      imo: form.imo,
      type: form.type,
      flag: form.flag,
      yearBuilt: form.yearBuilt ? parseInt(form.yearBuilt) : null,
    })
    setForm({ name: '', imo: '', type: '', flag: '', yearBuilt: '' })
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
      {validationError && <p style={{ color: 'red' }}>{validationError}</p>}
      <input name="name" placeholder="Gemi Adı" value={form.name} onChange={handleChange} />
      <input name="imo" placeholder="IMO No" value={form.imo} onChange={handleChange} />
      <input name="type" placeholder="Tip" value={form.type} onChange={handleChange} />
      <input name="flag" placeholder="Bayrak" value={form.flag} onChange={handleChange} />
      <input name="yearBuilt" placeholder="İnşa Yılı" value={form.yearBuilt} onChange={handleChange} />
      <button type="submit">Ekle</button>
    </form>
  )
}

export default ShipForm
