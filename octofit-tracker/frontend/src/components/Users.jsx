import { useEffect, useState } from 'react'
import { fetchCollection, hasCodespaceName } from './apiClient'

function Users() {
  const [users, setUsers] = useState([])
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadUsers() {
      try {
        setLoading(true)
        const result = await fetchCollection('users')

        if (!cancelled) {
          setUsers(result.items)
          setCount(result.count)
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load users')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadUsers()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section>
      <h2 className="h4">Users</h2>
      {!hasCodespaceName && (
        <div className="alert alert-warning" role="alert">
          VITE_CODESPACE_NAME is not defined. API calls are using the local fallback URL.
        </div>
      )}
      {loading && <p>Loading users...</p>}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      {!loading && !error && (
        <>
          <p className="text-body-secondary">Total users: {count}</p>
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Email</th>
                  <th scope="col">Fitness Level</th>
                  <th scope="col">Points</th>
                  <th scope="col">Weekly Goal</th>
                  <th scope="col">Team</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id || user.email}>
                    <td>{user.fullName || 'N/A'}</td>
                    <td>{user.email || 'N/A'}</td>
                    <td className="text-capitalize">{user.fitnessLevel || 'N/A'}</td>
                    <td>{typeof user.points === 'number' ? user.points : 'N/A'}</td>
                    <td>
                      {typeof user.weeklyGoalMinutes === 'number'
                        ? `${user.weeklyGoalMinutes} min`
                        : 'N/A'}
                    </td>
                    <td>{user.team?.name || 'Unassigned'}</td>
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

export default Users