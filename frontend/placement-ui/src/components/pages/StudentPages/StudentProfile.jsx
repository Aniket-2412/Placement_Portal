import React from "react";
import { Navbar, Nav, Container, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";


const fontLink = document.createElement("link");
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);


function StudentNavbar({ studentName, handleLogout }) {
  const navigate = useNavigate();

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className="shadow-sm"
      style={{
        height: "73px",
        backgroundColor: "#212529",
        fontFamily: "'Playfair Display', serif",
      }}
    >
      <Container>
        <Navbar.Brand
          onClick={() => navigate("/student/dashboard")}
          className="fw-bold"
          style={{
            fontSize: "1.3rem",
            letterSpacing: "0.3px",
            cursor: "pointer",
            fontFamily: "'Playfair Display', serif",
            color: "#fff",
          }}
        >
          Training and Placement Portal
        </Navbar.Brand>

        <Nav
          className="me-auto"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.03rem",
            fontWeight: "500",
            gap: "1rem",
          }}
        >
          <Nav.Link
            onClick={() => navigate("/student/dashboard")}
            className="fw-semibold"
            style={{ color: "#fff" }}
          >
            HOME
          </Nav.Link>

          <Nav.Link
            onClick={() => navigate("/student/dashboard")}
            className="fw-semibold"
             style={{ color: "#fff" }}
          >
            MY APPLIED JOBS
          </Nav.Link>

          <Nav.Link
            onClick={() => navigate("/student/current-openings")}
            className="fw-semibold"
             style={{ color: "#fff" }}
          >
            CURRENT OPENINGS
          </Nav.Link>

          <Nav.Link
            onClick={() => navigate("/student/profile")}
            className="fw-semibold"
             style={{ color: "#fff" }}
          >
            PROFILE
          </Nav.Link>
        </Nav>

        <div className="d-flex align-items-center">
          <span
            className="me-3 text-secondary"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: "500",
            }}
          >
            {studentName}
          </span>
          <Button
            variant="primary"
            onClick={handleLogout}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: "600",
            }}
          >
            <i className="bi bi-lock-fill me-1"></i> Logout
          </Button>
        </div>
      </Container>
    </Navbar>
  );
}

function StudentProfile() {
  const navigate = useNavigate();


  const studentName = localStorage.getItem("studentName") || "Demo Name";
  const studentEmail = localStorage.getItem("studentEmail") || "demo@example.com";

  const handleLogout = () => {
    localStorage.removeItem("studentToken");
    localStorage.removeItem("studentName");
    localStorage.removeItem("studentEmail");
    localStorage.removeItem("studentId");
    navigate("/student/login");
  };

  return (
    <>
      <StudentNavbar studentName={studentName} handleLogout={handleLogout} />

      <Container
        className="d-flex justify-content-center"
        style={{ minHeight: "80vh", alignItems: "center" }}
      >
        <Card className="shadow-lg p-4" style={{ width: "25rem" }}>
          <h3 className="mb-4 text-center ">Student Profile</h3>
          <div className="mb-3"><strong>Full Name:</strong> {studentName}</div>
          <div className="mb-3"><strong>Email:</strong> {studentEmail}</div>
        </Card>
      </Container>
    </>
  );
}

export default StudentProfile;
