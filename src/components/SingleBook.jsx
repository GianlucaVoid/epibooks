import { Card, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function SingleBook({ book, selected, setSelected }) {
  return (
    <Card
      onClick={() => setSelected(book.asin)}
      style={{
        cursor: 'pointer',
        border: selected === book.asin ? '3px solid red' : '1px solid #ddd',
        height: '100%',
      }}
    >
      <Card.Img
        variant="top"
        src={book.img}
        style={{ height: '300px', objectFit: 'cover' }}
      />

      <Card.Body>
        <Card.Title>{book.title}</Card.Title>

        <Link to={`/book/${book.asin}`}>
          <Button variant="dark">Dettagli</Button>
        </Link>
      </Card.Body>
    </Card>
  )
}

export default SingleBook