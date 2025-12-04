import React, { useState } from "react";
import { Navbar, Nav, Container, Button, Form, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function PostJob() {
  const navigate = useNavigate();
  const recruiterName = localStorage.getItem("recruiterName") || "Recruiter";
  const recruiterId = localStorage.getItem("recruiterId");
  const token = localStorage.getItem("recruiterToken");

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    salary_range: "",
    skills_required: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const handlePostJobClick = () => {
    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  
  const validateForm = () => {
    const titleRegex = /^[A-Za-z0-9\s]{3,50}$/;
    const descRegex = /^.{10,500}$/;
    const locationRegex = /^[A-Za-z\s]{2,50}$/;
    const salaryRegex = /^[0-9]{1,2}\s?-\s?[0-9]{1,2}$/; 
    const skillsRegex = /^[A-Za-z0-9\s,.-]{3,200}$/;

    if (!titleRegex.test(formData.title))
      return "Title must be 3–50 alphanumeric characters.";
    if (!descRegex.test(formData.description))
      return "Description must be between 10–500 characters.";
    if (!locationRegex.test(formData.location))
      return "Location must contain only letters and spaces.";
    if (!salaryRegex.test(formData.salary_range))
      return "Salary range must be in format like '6-12'.";
    if (!skillsRegex.test(formData.skills_required))
      return "Skills should be a comma-separated list of valid words.";

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:6400/api/recruiter/jobs",
        {
          recruiter_id: recruiterId,
          ...formData,
          verified: "no",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`, 
          },
        }
      );

      if (response.status === 201 || response.status === 200) {
       
        setSuccess("Job successfully posted!");
        setFormData({
          title: "",
          description: "",
          location: "",
          salary_range: "",
          skills_required: "",
        });

        
      }
    } catch (err) {
      console.error(err);
      setError("Failed to post job. Please try again later.");
    }
  };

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
                onClick={() => navigate("/recruiter/my-jobs")}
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

      {/* Page Content */}
      <Container
        className="d-flex flex-column justify-content-center align-items-center"
        style={{ minHeight: "calc(100vh - 56px)", marginTop: "60px" }}
      >
        <h3 className="mb-4">Welcome, {recruiterName}!</h3>

        {!showForm ? (
          <Button
            variant="primary"
            size="lg"
            onClick={handlePostJobClick}
            style={{ padding: "12px 40px", fontSize: "18px", borderRadius: "8px" }}
          >
            Post Job
          </Button>
        ) : (
          <Form
            onSubmit={handleSubmit}
            className="shadow-lg p-4 rounded"
            style={{ width: "100%", maxWidth: "600px", background: "#f9f9f9" }}
          >
            <h4 className="text-center mb-3">Create New Job</h4>

            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}

            <Form.Group className="mb-3">
              <Form.Label>Job Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter job title"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter job description"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Location</Form.Label>
              <Form.Control
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter job location"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Salary Range (e.g. 6-12)</Form.Label>
              <Form.Control
                type="text"
                name="salary_range"
                value={formData.salary_range}
                onChange={handleChange}
                placeholder="Enter salary range"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Skills Required</Form.Label>
              <Form.Control
                type="text"
                name="skills_required"
                value={formData.skills_required}
                onChange={handleChange}
                placeholder="e.g. React, Node.js, MongoDB"
                required
              />
            </Form.Group>

            <div className="text-center">
              <Button type="submit" variant="success" size="lg">
                Post Job
              </Button>
            </div>
          </Form>
        )}
      </Container>
    </>
  );
}

export default PostJob;
