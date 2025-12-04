import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Navbar, Nav, Button, Table, Spinner, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function StudentList() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

 
  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem("adminToken");

      const res = await axios.get("http://localhost:6400/api/admin/students", {
        headers: {
          Authorization: `Bearer ${token}`, 
        },
      });

      setStudents(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch students.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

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
            className="fw-semibold"
            style={{ color: "#fff", fontSize: "1.3rem", letterSpacing: "1px" }}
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
        <h2 className="fw-bold text-primary text-center mb-4">Student List</h2>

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
        ) : students.length === 0 ? (
          <Alert variant="info" className="text-center">
            No students found.
          </Alert>
        ) : (
          <Table striped bordered hover responsive>
            <thead className="table-dark text-center">
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>CGPA</th>
                <th>Resume Link</th>
                <th>Graduation Year</th>
                <th>Contact Number</th>
                <th>Created At</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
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
                  <td>{new Date(student.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Container>
    </>
  );
}

export default StudentList;
