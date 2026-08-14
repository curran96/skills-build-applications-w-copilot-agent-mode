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

function Workouts() {
  const [workouts, setWorkouts] = useState([])
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadWorkouts() {
      try {
        setLoading(true)
        const result = await fetchCollection('workouts')

        if (!cancelled) {
          setWorkouts(result.items)
          setCount(result.count)
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load workouts')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadWorkouts()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section>
      <h2 className="h4">Workouts</h2>
      {!hasCodespaceName && (
        <div className="alert alert-warning" role="alert">
          VITE_CODESPACE_NAME is not defined. API calls are using the local fallback URL.
        </div>
      )}
      {loading && <p>Loading workouts...</p>}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      {!loading && !error && (
        <>
          <p className="text-body-secondary">Total workouts: {count}</p>
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead>
                <tr>
                  <th scope="col">Scheduled</th>
                  <th scope="col">Title</th>
                  <th scope="col">User</th>
                  <th scope="col">Category</th>
                  <th scope="col">Difficulty</th>
                  <th scope="col">Duration</th>
                  <th scope="col">Completed</th>
                </tr>
              </thead>
              <tbody>
                {workouts.map((workout) => (
                  <tr key={workout._id || `${workout.user?._id || 'user'}-${workout.title || 'workout'}`}>
                    <td>{formatDate(workout.scheduledFor)}</td>
                    <td>{workout.title || 'N/A'}</td>
                    <td>{workout.user?.fullName || 'N/A'}</td>
                    <td className="text-capitalize">{workout.category || 'N/A'}</td>
                    <td className="text-capitalize">{workout.difficulty || 'N/A'}</td>
                    <td>
                      {typeof workout.estimatedMinutes === 'number'
                        ? `${workout.estimatedMinutes} min`
                        : 'N/A'}
                    </td>
                    <td>{workout.completed ? 'Yes' : 'No'}</td>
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

export default Workouts