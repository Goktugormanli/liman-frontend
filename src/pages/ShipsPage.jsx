import { useEffect, useState } from 'react'
import { shipsApi } from '../services/api'
import ShipForm from '../components/ShipForm'

function ShipsPage() {
  const [ships, setShips] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const loadShips = async () => {
    try {
      setLoading(true)
      const response = await shipsApi.getAll()
      setShips(response.data)
      setError('')
    } catch (err) {
      setError('Gemiler yüklenirken bir hata oluştu. Backend çalışıyor mu?')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadShips()
  }, [])

  const handleCreate = async (ship) => {
    try {
      await shipsApi.create(ship)
      loadShips()
    } catch (err) {
      if (err.response?.status === 409) {
        setError(err.response.data.message) // örn: IMO zaten kayıtlı
      } else {
        setError('Gemi eklenirken bir hata oluştu.')
      }
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Bu gemiyi silmek istediğine emin misin?')) return
    await shipsApi.delete(id)
    loadShips()
  }

  return (
    <div>
      <h1>Gemi Yönetimi</h1>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <ShipForm onSubmit={handleCreate} />

      {loading ? (
        <p>Yükleniyor...</p>
      ) : (
        <table border="1" cellPadding="8" style={{ marginTop: '1rem', width: '100%' }}>
          <thead>
            <tr>
              <th>Ad</th>
              <th>IMO</th>
              <th>Tip</th>
              <th>Bayrak</th>
              <th>İnşa Yılı</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {ships.map((ship) => (
              <tr key={ship.shipId}>
                <td>{ship.name}</td>
                <td>{ship.imo}</td>
                <td>{ship.type}</td>
                <td>{ship.flag}</td>
                <td>{ship.yearBuilt}</td>
                <td>
                  <button onClick={() => handleDelete(ship.shipId)}>Sil</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default ShipsPage
