import React, { useEffect, useState } from "react";
import { Navbar, Nav, Container, Button, Table, Spinner, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./StudentDashboard.css";


const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

function StudentDashboard() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const studentName = localStorage.getItem("studentName") || "demo account";

  const handleLogout = () => {
    localStorage.removeItem("studentToken");
    localStorage.removeItem("studentName");
    navigate("/");
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    navigate("/student/dashboard");
  };

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem("studentToken");
        const response = await axios.get("http://localhost:6400/api/students/1/applications", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setApplications(response.data);
      } catch (err) {
        console.error("Error fetching applications:", err);
        setError("Failed to load your applied jobs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  return (
    <>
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
            href="/student/dashboard"
            className="fw-bold"
            style={{
              fontSize: "1.3rem",
              letterSpacing: "0.3px",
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
              href="#"
              onClick={handleHomeClick}
              className="fw-semibold"
              style={{ color: "#fff" }} 
            >
              HOME
            </Nav.Link>

            <Nav.Link
              href="#"
              onClick={(e) => e.preventDefault()}
              className="fw-semibold active"
              style={{ color: "#fff" }} 
            >
              MY APPLIED JOBS
            </Nav.Link>

            <Nav.Link href="/student/current-openings" className="fw-semibold" style={{ color: "#fff" }}>
              CURRENT OPENINGS
            </Nav.Link>

            <Nav.Link href="/student/profile" className="fw-semibold" style={{ color: "#fff" }}>
              PROFILE
            </Nav.Link>
          </Nav>

          <div className="d-flex align-items-center">
            <span
              className="me-3"
              style={{ color: "#fff", fontFamily: "'Playfair Display', serif", fontWeight: "500" }}
            >
              {studentName}
            </span>
            <Button
              variant="outline-light"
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

     
      <Container className="mt-5 pt-5" style={{ fontFamily: "'Playfair Display', serif" }}>
        <h3 className="fw-bold mb-4">My Applied Jobs</h3>

        {loading ? (
          <div className="text-center mt-5">
            <Spinner animation="border" variant="primary" />
            <p>Loading your applications...</p>
          </div>
        ) : error ? (
          <Alert variant="danger">{error}</Alert>
        ) : applications.length === 0 ? (
          <Table bordered hover>
            <tbody>
              <tr>
                <td colSpan="3" className="text-center text-muted">
                  No jobs applied yet.
                </td>
              </tr>
            </tbody>
          </Table>
        ) : (
          <Table bordered hover>
            <thead className="table-light">
              <tr>
                <th>Job Title</th>
                <th>Applied On</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app.application_id}>
                  <td>{app.job_title}</td>
                  <td>{new Date(app.applied_at).toLocaleDateString()}</td>
                  <td className="text-capitalize">{app.status}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Container>
    </>
  );
}

export default StudentDashboard;
