import { Navbar, Container, Nav, Form } from 'react-bootstrap'

function MyNav({ searchQuery, setSearchQuery }) {
    return (
        <Navbar bg="dark" variant="dark" expand="lg" className="nav-shadow">
            <Container>
                <Navbar.Brand href="#">Epibooks</Navbar.Brand>

                <Nav className="me-auto">
                    <Nav.Link href="#">Home</Nav.Link>
                    <Nav.Link href="#">About</Nav.Link>
                    <Nav.Link href="#">Browse</Nav.Link>
                </Nav>

                <Form.Control
                    type="search"
                    placeholder="Cerca un libro..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ maxWidth: '260px' }}
                />
            </Container>
        </Navbar>
    )
}

export default MyNav