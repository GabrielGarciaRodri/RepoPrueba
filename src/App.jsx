import { useEffect, useState } from 'react'
import RadarDashboard from './RadarDashboard'

function App() {
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character')
      .then((res) => res.json())
      .then((data) => {
        setCharacters(data.results)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error}</p>

  return (
    <>
      <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
        <h1>Rick &amp; Morty Characters</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
          {characters.map((char) => (
            <div key={char.id} style={{ border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden' }}>
              <img src={char.image} alt={char.name} style={{ width: '100%' }} />
              <div style={{ padding: '0.5rem' }}>
                <h3 style={{ margin: '0 0 4px' }}>{char.name}</h3>
                <p style={{ margin: 0, color: char.status === 'Alive' ? 'green' : 'red' }}>
                  {char.status} — {char.species}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <RadarDashboard />
    </>
  )
}

export default App
