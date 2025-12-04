import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Table, Spinner, Alert, Button, Navbar, Nav } from "react-bootstrap";
import axios from "axios";


const fontLink = document.createElement("link");
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

function JobDescription() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applied, setApplied] = useState(false);
  const [error, setError] = useState(null);
  const [applying, setApplying] = useState(false);

  const studentName = localStorage.getItem("studentName") || "demo account";

  const handleLogout = () => {
    localStorage.removeItem("studentToken");
    localStorage.removeItem("studentName");
    localStorage.removeItem("studentId");
    navigate("/student/login");
  };

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await axios.get(`http://localhost:6400/api/jobs/${id}`);
        setJob(response.data);
      } catch (err) {
        console.error("Error fetching job:", err);
        setError("Failed to load job details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const handleApply = async () => {
    const studentId = localStorage.getItem("studentId");
    if (!studentId) {
      alert("Student ID not found. Please login again.");
      navigate("/student/login");
      return;
    }

    setApplying(true);
    try {
      const response = await axios.post("http://localhost:6400/api/applications", {
        student_id: studentId,
        job_id: id,
        status: "applied",
      });

      if (response.status === 200 || response.status === 201) {
        setApplied(true);
      } else {
        alert("Failed to apply. Please try again.");
      }
    } catch (err) {
      console.error("You have already registered for this job:", err);
      alert("Error applying for job. Please try again later.");
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <>
        <StudentNavbar studentName={studentName} handleLogout={handleLogout} />
        <Container className="text-center mt-5 pt-5">
          <Spinner animation="border" variant="primary" />
          <p>Loading job details...</p>
        </Container>
      </>
    );
  }

  if (error) {
    return (
      <>
        <StudentNavbar studentName={studentName} handleLogout={handleLogout} />
        <Container className="mt-5 pt-5">
          <Alert variant="danger">{error}</Alert>
        </Container>
      </>
    );
  }

  if (!job) {
    return (
      <>
        <StudentNavbar studentName={studentName} handleLogout={handleLogout} />
        <Container className="mt-5 pt-5">
          <Alert variant="warning">Job not found.</Alert>
        </Container>
      </>
    );
  }

  return (
    <>
      <StudentNavbar studentName={studentName} handleLogout={handleLogout} />

      <Container className="mt-5 pt-5" style={{ fontFamily: "'Playfair Display', serif" }}>
        <h3 className="fw-bold mb-4 text-center ">Job Description</h3>

        <Table bordered hover responsive className="shadow-sm">
          <tbody>
            <tr><th>Job Title</th><td>{job.title}</td></tr>
            <tr><th>Company</th><td>{job.company_name || "N/A"}</td></tr>
            <tr><th>Location</th><td>{job.location || "N/A"}</td></tr>
            <tr><th>Salary Range</th><td>{job.salary_range || "N/A"}</td></tr>
            <tr><th>Skills Required</th><td>{job.skills_required || "N/A"}</td></tr>
            <tr><th>Job Type</th><td>{job.job_type || "N/A"}</td></tr>
            <tr><th>Posted On</th><td>{new Date(job.created_at).toLocaleDateString()}</td></tr>
            <tr><th>Job Description</th><td>{job.description || "No detailed description available."}</td></tr>
          </tbody>
        </Table>

        <div className="text-center mt-4">
          {!applied ? (
            <Button
              variant="success"
              size="lg"
              onClick={handleApply}
              disabled={applying}
              style={{
                padding: "0.5rem 1.5rem",
                fontWeight: "600",
                fontFamily: "'Playfair Display', serif",
              }}
            >
              {applying ? "Applying..." : "Apply for this Job"}
            </Button>
          ) : (
            <Alert variant="success" className="fw-semibold mt-3">
              You have successfully applied for this job!
            </Alert>
          )}
        </div>
      </Container>
    </>
  );
}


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

export default JobDescription;
