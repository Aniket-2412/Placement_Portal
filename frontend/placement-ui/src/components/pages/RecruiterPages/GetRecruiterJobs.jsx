import React, { useState } from "react";
import { Navbar, Nav, Container, Button, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function GetRecruiterJobs() {
  const navigate = useNavigate();
  const recruiterId = localStorage.getItem("recruiterId");
  const recruiterName = localStorage.getItem("recruiterName") || "Recruiter";
  const token = localStorage.getItem("recruiterToken"); // ✅ Get token

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("recruiterToken");
    localStorage.removeItem("recruiterName");
    localStorage.removeItem("recruiterId");
    navigate("/");
  };

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get(
        `http://localhost:6400/api/recruiter/${recruiterId}/jobs`,
        {
          headers: {
            Authorization: `Bearer ${token}`, 
          },
        }
      );
      setJobs(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch jobs. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleViewCandidates = (jobId) => {
    
    navigate(`/recruiter/job/${jobId}/students`);
  };

  return (
    <>
    
      <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
        <Container>
          <Navbar.Brand className="text-light">Placement Portal</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="mx-auto" style={{ gap: "2rem" }}>
              <Nav.Link
                onClick={() => navigate("/recruiter/dashboard")}
                className="text-light"
              >
                Recruiter Dashboard
              </Nav.Link>
              <Nav.Link
                onClick={() => navigate("/recruiter/post-job")}
                className="text-light"
              >
                Post Job
              </Nav.Link>
            </Nav>
            <Nav className="ms-auto">
              <Button variant="outline-light" onClick={handleLogout}>
                Logout
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

    
      <Container style={{ marginTop: "80px" }}>
        <h3>Welcome, {recruiterName}!</h3>
        <Button className="my-3" onClick={fetchJobs}>
          Get My Posted Jobs
        </Button>

        {loading && <p>Loading jobs...</p>}
        {error && <p className="text-danger">{error}</p>}

        {jobs.length > 0 && (
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>#</th>
                <th>Job Title</th>
                <th>Location</th>
                <th>Salary Range</th>
                <th>Created At</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job, index) => (
                <tr key={job.job_id}>
                  <td>{index + 1}</td>
                  <td>{job.job_title}</td>
                  <td>{job.location}</td>
                  <td>{job.salary_range}</td>
                  <td>{new Date(job.created_at).toLocaleDateString()}</td>
                  <td>
                    <Button
                      variant="primary"
                      onClick={() => handleViewCandidates(job.job_id)}
                    >
                      View Candidates
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}

        {jobs.length === 0 && !loading && <p>No jobs found.</p>}
      </Container>
    </>
  );
}

export default GetRecruiterJobs;
