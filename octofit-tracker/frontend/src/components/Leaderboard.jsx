import { useEffect, useState } from 'react'
import { fetchCollection, hasCodespaceName } from './apiClient'

function Leaderboard() {
  const [entries, setEntries] = useState([])
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadLeaderboard() {
      try {
        setLoading(true)
        const result = await fetchCollection('leaderboard')

        if (!cancelled) {
          setEntries(result.items)
          setCount(result.count)
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load leaderboard')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadLeaderboard()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section>
      <h2 className="h4">Leaderboard</h2>
      {!hasCodespaceName && (
        <div className="alert alert-warning" role="alert">
          VITE_CODESPACE_NAME is not defined. API calls are using the local fallback URL.
        </div>
      )}
      {loading && <p>Loading leaderboard...</p>}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      {!loading && !error && (
        <>
          <p className="text-body-secondary">Total entries: {count}</p>
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead>
                <tr>
                  <th scope="col">Rank</th>
                  <th scope="col">Period</th>
                  <th scope="col">User</th>
                  <th scope="col">Team</th>
                  <th scope="col">Score</th>
                  <th scope="col">Highlights</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr key={entry._id || `${entry.period || 'period'}-${entry.rank || 'rank'}`}>
                    <td>{typeof entry.rank === 'number' ? entry.rank : 'N/A'}</td>
                    <td>{entry.period || 'N/A'}</td>
                    <td>{entry.user?.fullName || 'N/A'}</td>
                    <td>{entry.team?.name || 'N/A'}</td>
                    <td>{typeof entry.score === 'number' ? entry.score : 'N/A'}</td>
                    <td>{entry.highlights || 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  )
}

export default Leaderboard