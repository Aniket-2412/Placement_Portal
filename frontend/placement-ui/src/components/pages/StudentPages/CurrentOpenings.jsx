import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Table, Spinner, Alert, Button, Navbar, Nav } from "react-bootstrap";
import axios from "axios";


const fontLink = document.createElement("link");
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

function CurrentOpenings() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const studentName = localStorage.getItem("studentName") || "demo account";

  const handleLogout = () => {
    localStorage.removeItem("studentToken");
    localStorage.removeItem("studentName");
    navigate("/"); 
  };

 
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await axios.get("http://localhost:6400/api/jobs");
        setJobs(response.data);
        setLoading(false);
      } catch (err) {
        console.error(" Error fetching jobs:", err);
        setError("Failed to load job listings. Please try again later.");
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleJobClick = (id) => {
    navigate(`/student/job/${id}`);
  };

  if (loading) {
    return (
      <>
        <StudentNavbar studentName={studentName} handleLogout={handleLogout} />
        <Container className="text-center mt-5 pt-5">
          <Spinner animation="border" variant="primary" />
          <p>Loading current openings...</p>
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

  return (
    <>
     
      <StudentNavbar studentName={studentName} handleLogout={handleLogout} />

      
      <Container className="mt-5 pt-5">
        <h3 className="fw-bold mb-4">Current Openings</h3>

        {jobs.length === 0 ? (
          <Alert variant="info">No verified jobs available right now.</Alert>
        ) : (
          <Table bordered hover responsive>
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Job Title</th>
                <th>Location</th>
                <th>Salary Range</th>
                <th>Skills Required</th>
                <th>Posted On</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job, index) => (
                <tr key={job.id}>
                  <td>{index + 1}</td>
                  <td>{job.title}</td>
                  <td>{job.location || "N/A"}</td>
                  <td>{job.salary_range || "N/A"}</td>
                  <td>{job.skills_required || "N/A"}</td>
                  <td>{new Date(job.created_at).toLocaleDateString()}</td>
                  <td>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleJobClick(job.id)}
                    >
                      View Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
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

export default CurrentOpenings;
