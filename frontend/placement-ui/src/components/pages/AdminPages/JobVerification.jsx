import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Button, Container, Spinner, Alert, Navbar, Nav } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function JobVerification() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

 
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  
  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem("adminToken");

      if (!token) {
        setError("Unauthorized access! Please log in again.");
        setLoading(false);
        navigate("/admin/login");
        return;
      }

      const res = await axios.get("http://localhost:6400/api/admin/jobs", {
        headers: {
          Authorization: `Bearer ${token}`, 
        },
      });

      setJobs(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching jobs:", err);

      if (err.response && err.response.status === 403) {
        setError("Access forbidden! Please log in again.");
        localStorage.clear();
        navigate("/admin/login");
      } else {
        setError("Failed to fetch jobs. Try again later.");
      }

      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  
  const handleVerify = async (jobId) => {
    try {
      const token = localStorage.getItem("adminToken");

      if (!token) {
        alert("Session expired. Please log in again.");
        navigate("/admin/login");
        return;
      }

      await axios.put(
        `http://localhost:6400/api/admin/jobs/verify/${jobId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`, 
          },
        }
      );

      alert("Job verified successfully!");
      fetchJobs(); 
    } catch (err) {
      console.error("Error verifying job:", err);

      if (err.response && err.response.status === 403) {
        alert("Access forbidden! Please log in again.");
        localStorage.clear();
        navigate("/admin/login");
      } else {
        alert("Failed to verify job. Try again later.");
      }
    }
  };

  return (
    <>
      
      <Navbar
        expand="lg"
        fixed="top"
        style={{
          backgroundColor: "#212529",
          boxShadow: "0 3px 10px rgba(0,0,0,0.3)",
          height: "70px",
        }}
      >
        <Container>
          <Navbar.Brand
            className="fw-bold"
            style={{ color: "#fff", fontSize: "1.5rem", letterSpacing: "1px" }}
          >
            Admin Panel
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="admin-navbar" style={{ backgroundColor: "#fff" }} />
          <Navbar.Collapse id="admin-navbar">
            <Nav className="mx-auto" style={{ gap: "2rem" }}>
              <Nav.Link
                onClick={() => navigate("/admin/dashboard")}
                style={{ color: "#fff", fontWeight: "bold" }}
              >
                Dashboard
              </Nav.Link>
              <Nav.Link
                onClick={() => navigate("/admin/student-list")}
                style={{ color: "#fff", fontWeight: "bold" }}
              >
                Student List
              </Nav.Link>
              <Nav.Link
                onClick={() => navigate("/admin/jobs")}
                style={{ color: "#fff", fontWeight: "bold" }}
              >
                Jobs
              </Nav.Link>
              <Nav.Link
                onClick={() => navigate("/admin/recruiter-list")}
                style={{ color: "#fff", fontWeight: "bold" }}
              >
                Recruiter List
              </Nav.Link>
            </Nav>

            <Nav>
              <Button
                variant="light"
                onClick={handleLogout}
                style={{
                  color: "#000",
                  fontWeight: "bold",
                  border: "none",
                  padding: "8px 18px",
                }}
              >
                Logout
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

     
      <Container style={{ marginTop: "70px" }}>
        <h2 className="text-center mb-4 fw-bold text-primary">Job Verification</h2>

        {loading ? (
          <div
            className="d-flex justify-content-center align-items-center"
            style={{ height: "60vh" }}
          >
            <Spinner animation="border" variant="primary" />
          </div>
        ) : error ? (
          <Alert variant="danger" className="text-center">
            {error}
          </Alert>
        ) : jobs.length === 0 ? (
          <Alert variant="info" className="text-center">
            No jobs found for verification.
          </Alert>
        ) : (
          <Table striped bordered hover responsive>
            <thead className="table-dark text-center">
              <tr>
                <th>Job ID</th>
                <th>Title</th>
                <th>Description</th>
                <th>Location</th>
                <th>Salary Range</th>
                <th>Skills Required</th>
                <th>Recruiter ID</th>
                <th>Verified</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {jobs.map((job) => (
                <tr key={job.id}>
                  <td>{job.id}</td>
                  <td>{job.title}</td>
                  <td>{job.description}</td>
                  <td>{job.location}</td>
                  <td>{job.salary_range}</td>
                  <td>{job.skills_required}</td>
                  <td>{job.recruiter_id}</td>
                  <td>{job.verified}</td>
                  <td>
                    {job.verified === "yes" ? (
                      <Button variant="success" disabled>
                        Verified
                      </Button>
                    ) : (
                      <Button variant="primary" onClick={() => handleVerify(job.id)}>
                        Verify
                      </Button>
                    )}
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

export default JobVerification;
