import fantasy from '../data/fantasy.json'
import { Row, Col } from 'react-bootstrap'
import SingleBook from './SingleBook'

function AllTheBooks({ searchQuery, selected, setSelected }) {
  const filteredBooks = fantasy.filter((book) =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <Row className="g-4">
      {filteredBooks.map((book) => (
        <Col xs={12} sm={6} md={6} lg={4} xl={3} key={book.asin}>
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