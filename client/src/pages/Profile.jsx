import { useEffect, useState } from 'react'
import API from '../api'
import { Card } from 'react-bootstrap'

function Profile() {
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get('/auth/profile')
        setProfile(res.data)
      } catch (err) {
        console.error(err)
        alert('Error loading profile')
      }
    }
    fetchProfile()
  }, [])

  if (!profile) return <p>Loading...</p>

  return (
    <Card className="p-4">
      <h3>{profile.username}</h3>
      <p>Email: {profile.email}</p>
    </Card>
  )
}

export default Profile
