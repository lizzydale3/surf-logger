import { useEffect, useState } from 'react'
import API from '../api'
import { Form, Button, Card, Table } from 'react-bootstrap'

function SurfLogs() {
  const [logs, setLogs] = useState([])
  const [date, setDate] = useState('')
  const [spot, setSpot] = useState('')
  const [notes, setNotes] = useState('')

  useEffect(() => {
    API.get('/logs')
      .then(res => setLogs(res.data))
      .catch(err => console.error(err))
  }, [])

  const handleAdd = async (e) => {
    e.preventDefault()
    try {
      const res = await API.post('/logs', { date, spot, notes })
      setLogs(res.data.surfLogs) // updated logs array
      setDate('')
      setSpot('')
      setNotes('')
    } catch (err) {
      console.error(err)
      alert('Error adding log')
    }
  }

  return (
    <div>
      <Card className="p-4 mb-4">
        <h3>Add Surf Log</h3>
        <Form onSubmit={handleAdd}>
          <Form.Group className="mb-3">
            <Form.Label>Date</Form.Label>
            <Form.Control type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Spot</Form.Label>
            <Form.Control value={spot} onChange={(e) => setSpot(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Notes</Form.Label>
            <Form.Control value={notes} onChange={(e) => setNotes(e.target.value)} />
          </Form.Group>
          <Button variant="primary" type="submit">Add Log</Button>
        </Form>
      </Card>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Date</th>
            <th>Spot</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {logs.map(log => (
            <tr key={log._id}>
              <td>{new Date(log.date).toLocaleDateString()}</td>
              <td>{log.spot}</td>
              <td>{log.notes}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  )
}

export default SurfLogs
