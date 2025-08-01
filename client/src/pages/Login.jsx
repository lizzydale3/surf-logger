import { useState } from 'react'
import { Form, Button, Card } from 'react-bootstrap'
import API from '../api'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await API.post('/auth/login', { username, password })
      localStorage.setItem('token', res.data.token)
      navigate('/profile')
    } catch (err) {
      console.error(err)
      alert('Login failed')
    }
  }

  return (
    <Card className="p-4">
      <h3>Login</h3>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Username</Form.Label>
          <Form.Control value={username} onChange={(e) => setUsername(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </Form.Group>
        <Button variant="primary" type="submit">Login</Button>
      </Form>
    </Card>
  )
}

export default Login
