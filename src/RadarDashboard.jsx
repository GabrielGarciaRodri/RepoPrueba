import { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const CF_TOKEN = import.meta.env.VITE_CF_TOKEN

function RadarDashboard() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/radar/http/summary/device_type?dateRange=7d', {
      headers: {
        Authorization: `Bearer ${CF_TOKEN}`,
      },
    })
      .then((res) => res.json())
      .then((json) => {
        const summary = json.result.summary_0
        const parsed = [
          { name: 'Desktop', value: parseFloat(summary.desktop), fill: '#f6821f' },
          { name: 'Mobile', value: parseFloat(summary.mobile), fill: '#fbad41' },
          { name: 'Other', value: parseFloat(summary.other), fill: '#facc15' },
        ]
        setData(parsed)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', borderTop: '2px solid #f6821f', marginTop: '2rem' }}>
      <h1 style={{ color: '#f6821f' }}>Cloudflare Radar — HTTP Traffic by Device (Last 7 Days)</h1>

      {loading && <p>Loading Radar data...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {!loading && !error && (
        <>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
            {data.map((item) => (
              <div
                key={item.name}
                style={{
                  flex: 1,
                  background: '#1a1a1a',
                  color: '#f6821f',
                  borderRadius: '8px',
                  padding: '1rem',
                  textAlign: 'center',
                }}
              >
                <p style={{ margin: 0, fontSize: '0.85rem', color: '#aaa' }}>{item.name}</p>
                <p style={{ margin: '4px 0 0', fontSize: '2rem', fontWeight: 'bold' }}>
                  {item.value.toFixed(1)}%
                </p>
              </div>
            ))}
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="name" stroke="#aaa" />
              <YAxis unit="%" stroke="#aaa" domain={[0, 100]} />
              <Tooltip formatter={(val) => `${val.toFixed(2)}%`} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} fill="fill" />
            </BarChart>
          </ResponsiveContainer>
        </>
      )}
    </div>
  )
}

export default RadarDashboard
