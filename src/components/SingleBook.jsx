import { Card, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function SingleBook({ book, selected, setSelected }) {
    return (
        <Card
            className="book-card h-100"
            onClick={() => setSelected(book.asin)}
            style={{
                cursor: 'pointer',
                border: selected === book.asin ? '3px solid red' : 'none',
            }}
        >
            <Card.Img
                variant="top"
                src={book.img}
                className="book-img"
            />

            <Card.Body className="d-flex flex-column">
                <Card.Title style={{ fontSize: '1.1rem' }}>{book.title}</Card.Title>

                <div className="mt-auto">
                    <Link to={`/book/${book.asin}`}>
                        <Button variant="dark" size="sm">
                            Dettagli
                        </Button>
                    </Link>
                </div>
            </Card.Body>
        </Card>
    )
}

export default SingleBook