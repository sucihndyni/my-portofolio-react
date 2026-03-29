import Container from 'react-bootstrap/Container';

function Footer() {
  return (
    <footer 
     className="mt-5 py-2 text-white"
      style={{ backgroundColor: "#9c8fb2" }}
    >
      <Container className="text-center">
        <p className="mb-1">© 2026 My Profile</p>
      </Container>
    </footer>
  );
}

export default Footer;