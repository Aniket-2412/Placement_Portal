import React, { useEffect } from "react";
import { Container, Row, Col, Card, Image, ListGroup } from "react-bootstrap";
import AOS from "aos";
import "aos/dist/aos.css";
import akimage from "../images/AK.jpeg";
import skimage from "../images/SD.jpeg";
import asimage from "../images/AS.jpeg";
import placement1 from "../images/placement1.jpg";
import placement2 from "../images/placement2.jpg";
import placement3 from "../images/placement3.jpg";

const scrollStyle = {
  scrollBehavior: "smooth",
};

const AboutUs = () => {

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div style={scrollStyle}>
      <Container className="py-5">

        <section className="text-center mb-5" data-aos="fade-up">
          <h1 className="text-primary mb-3">About Our Placement Management System</h1>
          <p className="text-muted mx-auto" style={{ maxWidth: "800px" }}>
            Our Placement Management System helps streamline the entire recruitment process
            for students, recruiters, and the placement cell. It serves as a digital bridge
            connecting aspiring students with leading organizations through a single, 
            transparent platform.
          </p>
          <p className="text-muted mx-auto" style={{ maxWidth: "800px" }}>
            With real-time updates, recruiter dashboards, and automated tracking,
            we make campus placements smoother, faster, and more efficient for everyone involved.
          </p>
        </section>

       
<section className="text-center mb-5">
  <h2 className="text-primary mb-4" data-aos="fade-up">Placement Highlights</h2>
  <Row className="g-4 justify-content-center">
    <Col md={4} data-aos="zoom-in">
      <Card className="shadow-sm border-0">
        <Card.Img
          variant="top"
          src={placement1}
          alt="Placement 1"
          style={{ height: "250px", objectFit: "cover" }}
        />
        <Card.Body>
          <Card.Title>Top Recruiters</Card.Title>
          <Card.Text>Our students placed in top MNCs like TCS, Infosys, and Wipro.</Card.Text>
        </Card.Body>
      </Card>
    </Col>

    <Col md={4} data-aos="zoom-in" data-aos-delay="200">
      <Card className="shadow-sm border-0">
        <Card.Img
          variant="top"
          src={placement2}
          alt="Placement 2"
          style={{ height: "250px", objectFit: "cover" }}
        />
        <Card.Body>
          <Card.Title>Success Stories</Card.Title>
          <Card.Text>Students achieving dream roles in development and cloud domains.</Card.Text>
        </Card.Body>
      </Card>
    </Col>

    <Col md={4} data-aos="zoom-in" data-aos-delay="400">
      <Card className="shadow-sm border-0">
        <Card.Img
          variant="top"
          src={placement3}
          alt="Placement 3"
          style={{ height: "250px", objectFit: "cover" }}
        />
        <Card.Body>
          <Card.Title>Placement Drives</Card.Title>
          <Card.Text>Multiple placement drives conducted with excellent results.</Card.Text>
        </Card.Body>
      </Card>
    </Col>
  </Row>
</section>
        
        <section className="text-center mb-5">
          <h2 className="text-primary mb-4" data-aos="fade-up">Our Team</h2>
          <Row className="justify-content-center">
            <Col md={4} sm={6} className="mb-4 d-flex justify-content-center" data-aos="flip-left">
              <Card className="border-0 shadow-sm p-4 align-items-center" style={{ width: "18rem" }}>
                <Image
                  src={asimage}
                  roundedCircle
                  className="mb-3"
                  style={{ width: "150px", height: "150px", objectFit: "cover" }}
                />
                <Card.Body className="text-center">
                  <Card.Title>Aniket Sherkar</Card.Title>
                  <Card.Text>Backend Developer</Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} sm={6} className="mb-4 d-flex justify-content-center" data-aos="flip-left" data-aos-delay="200">
              <Card className="border-0 shadow-sm p-4 align-items-center" style={{ width: "18rem" }}>
                <Image
                  src={akimage}
                  roundedCircle
                  className="mb-3"
                  style={{ width: "150px", height: "150px", objectFit: "cover" }}
                />
                <Card.Body className="text-center">
                  <Card.Title>Ankita Kher</Card.Title>
                  <Card.Text>Frontend Developer</Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} sm={6} className="mb-4 d-flex justify-content-center" data-aos="flip-left" data-aos-delay="400">
              <Card className="border-0 shadow-sm p-4 align-items-center" style={{ width: "18rem" }}>
                <Image
                  src={skimage}
                  roundedCircle
                  className="mb-3"
                  style={{ width: "150px", height: "150px", objectFit: "cover" }}
                />
                <Card.Body className="text-center">
                  <Card.Title>Sanskruti Dhole</Card.Title>
                  <Card.Text>Database & API Developer</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </section>

        
        <section className="mb-5" data-aos="fade-up">
          <h2 className="text-primary text-center mb-4">Latest Placement News</h2>
          <ListGroup className="mx-auto" style={{ maxWidth: "700px" }}>
            <ListGroup.Item>🎓 95% of students placed in top IT companies (2025 Batch).</ListGroup.Item>
            <ListGroup.Item>💼 New partnerships with TCS, Infosys, and Amazon.</ListGroup.Item>
            <ListGroup.Item>🚀 Upcoming campus drives: Capgemini, Wipro, Tech Mahindra.</ListGroup.Item>
            <ListGroup.Item>🌐 AI-powered job recommendations launched on our portal.</ListGroup.Item>
          </ListGroup>
        </section>
      </Container>

      <footer className="bg-dark text-light py-4 mt-5">
        <Container>
          <Row>
            <Col md={4} className="mb-3">
              <h5>Placement Management System</h5>
              <p>
                Empowering students and recruiters through technology-driven campus placements.
                We aim to make every placement process transparent, efficient, and successful.
              </p>
            </Col>

            <Col md={4} className="mb-3">
              <h5>Quick Links</h5>
              <ul className="list-unstyled">
                <li><a href="/" className="text-light text-decoration-none">Home</a></li>
                <li><a href="/aboutus" className="text-light text-decoration-none">About</a></li>
              </ul>
            </Col>

            <Col md={4} className="mb-3">
              <h5>Stay Updated</h5>
              <p>Follow our latest campus drives and placement updates.</p>
              <p>📧 placement@college.edu</p>
              <p>📍 Pune, India</p>
            </Col>
          </Row>

          <hr className="border-light" />
          <p className="text-center mb-0">
            © {new Date().getFullYear()} Placement Management System. All Rights Reserved.
          </p>
        </Container>
      </footer>
    </div>
  );
};

export default AboutUs;