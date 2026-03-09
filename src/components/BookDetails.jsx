import { useParams } from 'react-router-dom'
import fantasy from '../data/fantasy.json'
import CommentArea from './CommentArea'
import { Container, Row, Col, Card } from 'react-bootstrap'

function BookDetails() {
  const { asin } = useParams()

  const book = fantasy.find((b) => b.asin === asin)

  if (!book) {
    return <h2>Libro non trovato</h2>
  }

  return (
    <Container>
      <Row>
        <Col md={6}>
          <Card>
            <Card.Img variant="top" src={book.img} />
            <Card.Body>
              <Card.Title>{book.title}</Card.Title>
              <Card.Text>Prezzo: {book.price}€</Card.Text>
              <Card.Text>Categoria: {book.category}</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <CommentArea asin={asin} />
        </Col>
      </Row>
    </Container>
  )
}

export default BookDetails