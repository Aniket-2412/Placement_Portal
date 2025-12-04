import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import "./Home.css";

export default function Home() {
  return (
    <>
      
      <section className="home-bg">
        <div className="overlay d-flex align-items-center justify-content-center text-center">
          <Container>
            <h1>Welcome to the Training & Placement Portal</h1>
            <p className="lead">
              Bridging the gap between students and recruiters — your journey to success starts here!
            </p>
          </Container>
        </div>
      </section>

      
      <section className="contact-section py-5">
        <Container>
          <h2 className="contact-title text-center mb-3">Contact Us</h2>
          <p className="contact-subtext text-center mb-5">
            Have questions or need assistance? We're here to help you.
          </p>
          <Row className="justify-content-center g-4">
            <Col md={4}>
              <Card className="contact-card text-center shadow-sm border-0">
                <Card.Body>
                  <h5>📍 Our Office</h5>
                  <p>
                    Training & Placement Cell,
                    Pune, Maharashtra, India
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="contact-card text-center shadow-sm border-0">
                <Card.Body>
                  <h5>📧 Email Us</h5>
                  <p>placementoffice@metrocity.edu.in</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="contact-card text-center shadow-sm border-0">
                <Card.Body>
                  <h5>📞 Call Us</h5>
                  <p>+91 98765 43210</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      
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
              <p>📍 Pune,India</p>
            </Col>
          </Row>
          
          <hr className="border-light" />
          <p className="text-center mb-0">
            © {new Date().getFullYear()} Placement Management System. All Rights Reserved.
          </p>
        </Container>
      </footer>
    </>
  );
}
