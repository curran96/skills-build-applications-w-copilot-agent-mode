import { useEffect, useState } from 'react'
import { fetchCollection, hasCodespaceName } from './apiClient'

function formatDate(dateValue) {
  if (!dateValue) {
    return 'N/A'
  }

  const date = new Date(dateValue)
  if (Number.isNaN(date.getTime())) {
    return 'N/A'
  }

  return date.toLocaleString()
}

function Activities() {
  const [activities, setActivities] = useState([])
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadActivities() {
      try {
        setLoading(true)
        const result = await fetchCollection('activities')

        if (!cancelled) {
          setActivities(result.items)
          setCount(result.count)
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load activities')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadActivities()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section>
      <h2 className="h4">Activities</h2>
      {!hasCodespaceName && (
        <div className="alert alert-warning" role="alert">
          VITE_CODESPACE_NAME is not defined. API calls are using the local fallback URL.
        </div>
      )}
      {loading && <p>Loading activities...</p>}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      {!loading && !error && (
        <>
          <p className="text-body-secondary">Total activities: {count}</p>
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead>
                <tr>
                  <th scope="col">Date</th>
                  <th scope="col">Type</th>
                  <th scope="col">User</th>
                  <th scope="col">Team</th>
                  <th scope="col">Duration</th>
                  <th scope="col">Distance</th>
                  <th scope="col">Calories</th>
                </tr>
              </thead>
              <tbody>
                {activities.map((activity) => (
                  <tr key={activity._id || `${activity.user?._id || 'user'}-${activity.performedAt || 'date'}`}>
                    <td>{formatDate(activity.performedAt)}</td>
                    <td className="text-capitalize">{activity.type || 'N/A'}</td>
                    <td>{activity.user?.fullName || 'N/A'}</td>
                    <td>{activity.team?.name || 'N/A'}</td>
                    <td>
                      {typeof activity.durationMinutes === 'number'
                        ? `${activity.durationMinutes} min`
                        : 'N/A'}
                    </td>
                    <td>
                      {typeof activity.distanceKm === 'number' ? `${activity.distanceKm} km` : 'N/A'}
                    </td>
                    <td>
                      {typeof activity.caloriesBurned === 'number'
                        ? activity.caloriesBurned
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

export default Activities