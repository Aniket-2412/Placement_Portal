import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Navbar, Nav, Button, Table, Spinner, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function AllRecruiterList() {
  const navigate = useNavigate();
  const [recruiters, setRecruiters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  
  const fetchRecruiters = async () => {
    try {
      const token = localStorage.getItem("adminToken"); 

      if (!token) {
        setError("Unauthorized access! Please log in again.");
        setLoading(false);
        navigate("/admin/login");
        return;
      }

      const res = await axios.get("http://localhost:6400/api/admin/recruiters", {
        headers: {
          Authorization: `Bearer ${token}`, 
        },
      });

      setRecruiters(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching recruiters:", err);

      if (err.response && err.response.status === 403) {
        setError("Access forbidden! Please log in again.");
        localStorage.clear();
        navigate("/admin/login");
      } else {
        setError("Failed to fetch recruiters. Try again later.");
      }

      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecruiters();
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
        <h2 className="fw-bold text-primary text-center mb-4">Recruiter List</h2>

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
        ) : recruiters.length === 0 ? (
          <Alert variant="info" className="text-center">
            No recruiters found.
          </Alert>
        ) : (
          <Table striped bordered hover responsive>
            <thead className="table-dark text-center">
              <tr>
                <th>ID</th>
                <th>Company Name</th>
                <th>Recruiter Name</th>
                <th>Email</th>
                <th>Contact Number</th>
                <th>Created At</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {recruiters.map((recruiter) => (
                <tr key={recruiter.id}>
                  <td>{recruiter.id}</td>
                  <td>{recruiter.company_name}</td>
                  <td>{recruiter.full_name}</td>
                  <td>{recruiter.email}</td>
                  <td>{recruiter.contact_number}</td>
                  <td>{new Date(recruiter.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Container>
    </>
  );
}

export default AllRecruiterList;