import { Container, Row, Col, Card } from "react-bootstrap";

function About() {
    return (
        <>
            <section id="about" className="py-5" style={{ background: "#ece9f0" }}>
                <Container>

                    <Row className="mb-4 text-center">
                        <Col>
                            <h2>
                                <i className="bi bi-person-circle me-3"></i>
                                About Me
                            </h2>
                        </Col>
                    </Row>

                    <Row className="g-4">
                        <Col md={5}>
                            <Card className="shadow-sm h-100">
                                <Card.Body>
                                    <h4 className="mb-4">Informasi Diri</h4>

                                    <p><strong>Nama:</strong> Suci Handayani</p>
                                    <p><strong>NIM:</strong> 12450120917</p>
                                    <p><strong>Jurusan:</strong> Teknik Informatika</p>
                                    <p><strong>Fakultas:</strong> Fakultas Sains dan Teknologi</p>
                                    <p><strong>Universitas:</strong> UIN Suska Riau</p>
                                    <p><strong>Email:</strong> sucihndyn2@gmail.com</p>
                                    <p><strong>Alamat:</strong> Riau, Indonesia</p>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={7}>
                            <Card className="shadow-sm h-100">
                                <Card.Body>
                                    <h4 className="mb-3">Deskripsi</h4>

                                    <p>
                                        Saya adalah mahasiswa Teknik Informatika yang tertarik
                                        pada pengembangan web dan aplikasi. Saya sedang
                                        mempelajari HTML, CSS, JavaScript, dan React.
                                    </p>

                                    <p>
                                        Beberapa proyek yang pernah saya buat antara lain desain
                                        aplikasi pemesanan makanan menggunakan Android Studio
                                        serta website profil sederhana menggunakan HTML dan CSS.
                                    </p>

                                    <p>
                                        Saya memiliki minat untuk terus belajar teknologi baru
                                        dan mengembangkan kemampuan dalam bidang front-end
                                        development.
                                    </p>

                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    {/* SOSIAL MEDIA */}
                    <Row className="justify-content-center mt-5">
                        <Col md={6}>
                            <div className="d-flex justify-content-between gap-3">

                                {/* GitHub */}
                                <a
                                    href="https://github.com/sucihndyni"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-decoration-none text-dark flex-fill"
                                >
                                    <div className="p-3 bg-white rounded shadow-sm d-flex align-items-center">
                                        <i className="bi bi-github fs-2 me-3" style={{ color: "#333" }}></i>
                                        <div>
                                            <h6 className="mb-0">GitHub</h6>
                                            <small className="text-muted">github.com/sucihndyni</small>
                                        </div>
                                    </div>
                                </a>

                                {/* Instagram */}
                                <a
                                    href="https://instagram.com/ciihand"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-decoration-none text-dark flex-fill"
                                >
                                    <div className="p-3 bg-white rounded shadow-sm d-flex align-items-center">
                                        <i className="bi bi-instagram fs-2 me-3" style={{ color: "#E1306C" }}></i>
                                        <div>
                                            <h6 className="mb-0">Instagram</h6>
                                            <small className="text-muted">instagram.com/ciihand</small>
                                        </div>
                                    </div>
                                </a>

                            </div>
                        </Col>
                    </Row>

                </Container>
            </section>
        </>
    );
}

export default About;