import { useEffect, useState } from 'react'
import { fetchCollection, hasCodespaceName } from './apiClient'

function Teams() {
  const [teams, setTeams] = useState([])
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadTeams() {
      try {
        setLoading(true)
        const result = await fetchCollection('teams')

        if (!cancelled) {
          setTeams(result.items)
          setCount(result.count)
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load teams')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadTeams()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section>
      <h2 className="h4">Teams</h2>
      {!hasCodespaceName && (
        <div className="alert alert-warning" role="alert">
          VITE_CODESPACE_NAME is not defined. API calls are using the local fallback URL.
        </div>
      )}
      {loading && <p>Loading teams...</p>}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      {!loading && !error && (
        <>
          <p className="text-body-secondary">Total teams: {count}</p>
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead>
                <tr>
                  <th scope="col">Team</th>
                  <th scope="col">City</th>
                  <th scope="col">Members</th>
                  <th scope="col">Captain</th>
                  <th scope="col">Weekly Distance Goal</th>
                </tr>
              </thead>
              <tbody>
                {teams.map((team) => (
                  <tr key={team._id || team.name}>
                    <td>{team.name || 'N/A'}</td>
                    <td>{team.city || 'N/A'}</td>
                    <td>{Array.isArray(team.members) ? team.members.length : 'N/A'}</td>
                    <td>{team.captain?.fullName || 'N/A'}</td>
                    <td>
                      {typeof team.weeklyDistanceGoalKm === 'number'
                        ? `${team.weeklyDistanceGoalKm} km`
                        : 'N/A'}
                    </td>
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

export default Teams