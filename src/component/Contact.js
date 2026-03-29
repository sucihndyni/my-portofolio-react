import { Container, Form, Button } from 'react-bootstrap';

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault(); 

    alert("Pesan berhasil dikirim!"); 
  };

  return (
    <Container
      className="mt-5"
      id="contact"
      style={{
        backgroundColor: "#ece9f0",
        paddingTop: "100px",
        paddingBottom: "50px"
      }}
    >
      <h2 className="text-center mb-4">
        <i className="bi bi-envelope-paper-fill me-2"></i>
        Contact Me
      </h2>

      <Form onSubmit={handleSubmit} className="shadow p-4 rounded">
        <Form.Group className="mb-3">
          <Form.Label>Nama</Form.Label>
          <Form.Control type="text" placeholder="Masukkan nama" />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" placeholder="Masukkan email" />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Pesan</Form.Label>
          <Form.Control as="textarea" rows={3} placeholder="Tulis pesan..." />
        </Form.Group>

        <Button
          type="submit"
          style={{ backgroundColor: "#9c8fb2", border: "none" }}
        >
          Kirim
        </Button>
      </Form>
    </Container>
  );
}

export default Contact;