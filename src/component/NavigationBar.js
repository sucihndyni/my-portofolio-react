import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function NavigationBar() {
  return (
    <Navbar
      fixed="top" expand="lg" variant="dark" className="shadow-sm" style={{ backgroundColor: "#9c8fb2"}} 
    >
      <Container>
        <Navbar.Brand href="#home">My Profile</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home">
              <i className="bi bi-house-fill me-2"></i> Home
            </Nav.Link>

            <Nav.Link href="#about">
              <i className="bi bi-person-circle me-3"></i> About
            </Nav.Link>

            <Nav.Link href="#contact">
              <i className="bi bi-envelope-paper-fill me-2"></i> Contact Me
            </Nav.Link>
          </Nav>
          <Nav>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;