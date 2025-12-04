import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

// ✅ Import Google Fonts: Merriweather (for heading + nav) + Quicksand (for user name & button)
const fontLink = document.createElement("link");
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Quicksand:wght@400;500;600&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

function StudentNavbar({ studentName, handleLogout }) {
  const navigate = useNavigate();

  return (
    <Navbar
      bg="dark"
      variant="dark"
      expand="lg"
      fixed="top"
      className="px-3 shadow-sm"
      style={{
        letterSpacing: "0.3px",
      }}
    >
      <Container fluid>
        {/* ✅ Brand / Logo */}
        <Navbar.Brand
          onClick={() => navigate("/student/dashboard")}
          className="fw-bold text-light"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.9rem",
            cursor: "pointer",
            letterSpacing: "0.8px",
          }}
        >
          Placement Portal
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="student-navbar-nav" />

        {/* ✅ Navbar links */}
        <Navbar.Collapse
          id="student-navbar-nav"
          className="justify-content-end align-items-center"
        >
          <Nav
            className="d-flex align-items-center gap-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.1rem",
              fontWeight: "600",
            }}
          >
            <Nav.Link
              onClick={() => navigate("/student/dashboard")}
              className="text-light"
            >
              HOME
            </Nav.Link>

            <Nav.Link
              onClick={() => navigate("/student/applied-jobs")}
              className="text-light"
            >
              MY APPLIED JOBS
            </Nav.Link>

            <Nav.Link
              onClick={() => navigate("/student/current-openings")}
              className="text-light"
            >
              CURRENT OPENINGS
            </Nav.Link>

            <Nav.Link
              onClick={() => navigate("/student/profile")}
              className="text-light"
            >
              PROFILE
            </Nav.Link>

            {/* ✅ Student name + Logout button */}
            <div className="d-flex align-items-center ms-3">
              <span
                className="me-3 text-light"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: "500",
                  fontSize: "0.95rem",
                }}
              >
                {studentName}
              </span>
              <Button
                variant="outline-light"
                size="sm"
                onClick={handleLogout}
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: "600",
                  fontSize: "0.85rem",
                  borderRadius: "8px",
                }}
              >
                <i className="bi bi-lock-fill me-1"></i> Logout
              </Button>
            </div>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default StudentNavbar;
