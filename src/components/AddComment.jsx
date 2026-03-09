import { useState } from 'react'
import { Form, Button } from 'react-bootstrap'

function AddComment({ asin }) {
  const [comment, setComment] = useState('')
  const [rate, setRate] = useState('1')

  const sendComment = () => {
    if (!asin) return

    const newComment = {
      comment: comment,
      rate: rate,
      elementId: asin,
    }

    fetch('https://striveschool-api.herokuapp.com/api/comments/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer YOUR_TOKEN',
      },
      body: JSON.stringify(newComment),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data)
        setComment('')
        setRate('1')
      })
      .catch((err) => {
        console.log(err)
      })
  }

  return (
    <Form className="mt-3">
      <Form.Group className="mb-2">
        <Form.Label>Commento</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Voto</Form.Label>
        <Form.Select value={rate} onChange={(e) => setRate(e.target.value)}>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </Form.Select>
      </Form.Group>

      <Button variant="primary" onClick={sendComment}>
        Invia
      </Button>
    </Form>
  )
}

export default AddComment