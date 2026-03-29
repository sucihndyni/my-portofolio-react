import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Image from 'react-bootstrap/Image';
import Row from 'react-bootstrap/Row';
import gbr1 from "../image/gbr1.jpeg";

function Hero() {
  return (
    <>
      <section
        id="home"
        className="text-center " 
        
        style={{
          backgroundColor: "#ece9f0",
          paddingTop: "120px",
          paddingBottom: "1px"
        }}
      >
        <Container>
          <Row className="justify-content-center">
            <Col xs={6} md={4}>
              <Image
                src={gbr1}
                roundedCircle
                width={200}
                height={200}
                style={{ objectFit: "cover" }}
                className="shadow"
              />
            </Col>
          </Row>

          <h1 className="mt-3">Suci Handayani</h1>
          <p className="lead">Informatics Engineering Student</p>
        </Container>
      </section>

     <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
      >
        <path
          fill="#ece9f0"
          fillOpacity="1"
          d="M0,160L48,170.7C96,181,192,203,288,202.7C384,203,480,181,576,181.3C672,181,768,203,864,218.7C960,235,1056,245,1152,229.3C1248,213,1344,171,1392,149.3L1440,128L1440,0L0,0Z"
        ></path>
      </svg>
    </>
  )
}

export default Hero