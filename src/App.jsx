import { useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { Routes, Route } from 'react-router-dom'
import MyNav from './components/MyNav'
import MyFooter from './components/MyFooter'
import Welcome from './components/Welcome'
import AllTheBooks from './components/AllTheBooks'
import CommentArea from './components/CommentArea'
import BookDetails from './components/BookDetails'
import NotFound from './components/NotFound'

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selected, setSelected] = useState(null)

  return (
    <>
      <MyNav searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <Container className="mt-4">
        <Welcome />

        <Routes>
          <Route
            path="/"
            element={
              <Row>
                <Col md={8}>
                  <AllTheBooks
                    searchQuery={searchQuery}
                    selected={selected}
                    setSelected={setSelected}
                  />
                </Col>

                <Col md={4}>
                  <CommentArea asin={selected} />
                </Col>
              </Row>
            }
          />

          <Route path="/book/:asin" element={<BookDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Container>

      <MyFooter />
    </>
  )
}

export default App