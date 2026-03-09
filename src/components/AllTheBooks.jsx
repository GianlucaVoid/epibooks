import fantasy from '../data/fantasy.json';
import { Row, Col } from 'react-bootstrap';
import SingleBook from './SingleBook.jsx';

function AllTheBooks({ searchQuery, selected, setSelected }) {
    const filteredBooks = fantasy.filter((book) =>
        book.title.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <Row>
            {filteredBooks.map((book) => (
                <Col md={4} className="mb-3" key={book.asin}>
                    <SingleBook
                        book={book}
                        selected={selected}
                        setSelected={setSelected}
                    />
                </Col>
            ))}
        </Row>
    )
}

export default AllTheBooks