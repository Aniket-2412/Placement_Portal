import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Table, Container, Button, Navbar, Nav } from "react-bootstrap";
import axios from "axios";

function AllRecruiterStudent() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);

        const token = localStorage.getItem("token"); 

        const res = await axios.get(
          `http://localhost:6400/recruiter/job/${jobId}/students`,
          {
            headers: {
              Authorization: `Bearer ${token}`, 
            },
          }
        );

        setStudents(res.data);
      } catch (err) {
        console.error(err);
        setError("");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, [jobId]);

  return (
    <>
      {/* Navbar */}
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
                onClick={() => navigate("/recruiter/my-jobs")}
                className="text-light"
              >
                My Jobs
              </Nav.Link>
            </Nav>
            <Nav className="ms-auto">
              <Button variant="outline-light" onClick={() => navigate("/")}>
                Logout
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Page Content */}
      <Container style={{ marginTop: "80px" }}>
        <h3>Students Applied for Job ID: {jobId}</h3>
        {loading && <p>Loading students...</p>}
        {error && <p className="text-danger">{error}</p>}

        {students.length > 0 ? (
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>#</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>CGPA</th>
                <th>Resume</th>
                <th>Graduation Year</th>
                <th>Contact</th>
                <th>Status</th>
                <th>Applied At</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student.student_id}>
                  <td>{index + 1}</td>
                  <td>{student.full_name}</td>
                  <td>{student.email}</td>
                  <td>{student.cgpa}</td>
                  <td>
                    <a
                      href={student.resume_link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Resume
                    </a>
                  </td>
                  <td>{student.graduation_year}</td>
                  <td>{student.contact_number}</td>
                  <td>{student.status}</td>
                  <td>{new Date(student.applied_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          !loading && <p>No students applied yet.</p>
        )}
      </Container>
    </>
  );
}

export default AllRecruiterStudent;
