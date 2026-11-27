import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchUser() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users/1',
          { signal: controller.signal }
        )

        if (!response.ok) throw new Error('Unable to load user profile.')

        const data = await response.json()
        setUser(data)
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    fetchUser()
    return () => controller.abort()
  }, [])

  return (
    <main className="container">
      <section className="card">
        <span className="tag">React useEffect</span>
        <h1>User Profile</h1>
        <p>Fetching user information from JSONPlaceholder API.</p>

        {loading && <div className="status">Loading profile...</div>}
        {error && <div className="error">{error}</div>}

        {user && (
          <div className="profile">
            <div className="avatar">{user.name.charAt(0)}</div>
            <h2>{user.name}</h2>
            <p className="username">@{user.username}</p>

            <div className="details">
              <div><span>Email</span><strong>{user.email}</strong></div>
              <div><span>Phone</span><strong>{user.phone}</strong></div>
              <div><span>Website</span><strong>{user.website}</strong></div>
              <div><span>Company</span><strong>{user.company.name}</strong></div>
              <div><span>City</span><strong>{user.address.city}</strong></div>
            </div>
          </div>
        )}

        <p className="note">useEffect fetches the profile once when the component mounts. AbortController cleans up the request.</p>
      </section>
    </main>
  )
}

export default App
