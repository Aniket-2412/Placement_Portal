import React, { useState } from "react";
import { Container, Form, Button, Card, Alert } from "react-bootstrap";
import axios from "axios";

function RecruiterRegister() {
  const [recruiter, setRecruiter] = useState({
    full_name: "",
    email: "",
    password_hash: "",
    company_name: "",
    company_address: "",
    contact_number: "",
  });

  const [message, setMessage] = useState(null);
  const [variant, setVariant] = useState("success");
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setRecruiter({ ...recruiter, [e.target.name]: e.target.value });
  };

  
  const validateForm = () => {
    const newErrors = {};

    if (!/^[A-Za-z\s]{3,}$/.test(recruiter.full_name.trim())) {
      newErrors.full_name = "Full name must contain only letters (min 3 characters).";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recruiter.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
        recruiter.password_hash
      )
    ) {
      newErrors.password_hash =
        "Password must include uppercase, lowercase, number, and special character (min 8 chars).";
    }

    if (!/^[A-Za-z0-9\s&.-]{3,}$/.test(recruiter.company_name.trim())) {
      newErrors.company_name =
        "Company name must be at least 3 characters and can include letters, numbers, & . -";
    }

    if (recruiter.company_address && recruiter.company_address.trim().length < 5) {
      newErrors.company_address = "Address must be at least 5 characters long.";
    }

    if (!/^[0-9]{10}$/.test(recruiter.contact_number.trim())) {
      newErrors.contact_number = "Contact number must be exactly 10 digits.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setVariant("danger");
      setMessage("Please correct the errors before submitting.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:6400/api/recruiter/register", recruiter);

      setVariant("success");
      setMessage("Successfully registered! Redirecting to Home...");

      
      setRecruiter({
        full_name: "",
        email: "",
        password_hash: "",
        company_name: "",
        company_address: "",
        contact_number: "",
      });
      setErrors({});

      
      setTimeout(() => {
        window.location.href = "/";
      }, 1500);

    } catch (error) {
      console.error(error);
      setVariant("danger");
      if (error.response && error.response.data.message) {
        setMessage(error.response.data.message);
      } else {
        setMessage("Something went wrong! Please try again.");
      }
    }
  };

  return (
    <Container
      className="d-flex justify-content-center align-items-start"
      style={{ minHeight: "100vh", paddingTop: "40px", paddingBottom: "50px" }}
    >
      <Card style={{ width: "28rem" }} className="p-4 shadow-lg">
        <h3 className="text-center mb-4">Recruiter Registration</h3>

        {message && (
          <Alert variant={variant} onClose={() => setMessage(null)} dismissible>
            {message}
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          
          <Form.Group className="mb-3" controlId="formFullName">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your full name"
              name="full_name"
              value={recruiter.full_name}
              onChange={handleChange}
              isInvalid={!!errors.full_name}
            />
            <Form.Control.Feedback type="invalid">{errors.full_name}</Form.Control.Feedback>
          </Form.Group>

          
          <Form.Group className="mb-3" controlId="formEmail">
            <Form.Label>Email Address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              name="email"
              value={recruiter.email}
              onChange={handleChange}
              isInvalid={!!errors.email}
            />
            <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
          </Form.Group>

          
          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter a strong password"
              name="password_hash"
              value={recruiter.password_hash}
              onChange={handleChange}
              isInvalid={!!errors.password_hash}
            />
            <Form.Control.Feedback type="invalid">{errors.password_hash}</Form.Control.Feedback>
          </Form.Group>

        
          <Form.Group className="mb-3" controlId="formCompanyName">
            <Form.Label>Company Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your company name"
              name="company_name"
              value={recruiter.company_name}
              onChange={handleChange}
              isInvalid={!!errors.company_name}
            />
            <Form.Control.Feedback type="invalid">{errors.company_name}</Form.Control.Feedback>
          </Form.Group>

          
          <Form.Group className="mb-3" controlId="formAddress">
            <Form.Label>Company Address</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your company address"
              name="company_address"
              value={recruiter.company_address}
              onChange={handleChange}
              isInvalid={!!errors.company_address}
            />
            <Form.Control.Feedback type="invalid">{errors.company_address}</Form.Control.Feedback>
          </Form.Group>

          
          <Form.Group className="mb-3" controlId="formContact">
            <Form.Label>Contact Number</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter contact number"
              name="contact_number"
              value={recruiter.contact_number}
              onChange={handleChange}
              isInvalid={!!errors.contact_number}
            />
            <Form.Control.Feedback type="invalid">{errors.contact_number}</Form.Control.Feedback>
          </Form.Group>

          <div className="d-grid">
            <Button variant="primary" type="submit">
              Register
            </Button>
          </div>

          <div className="text-center mt-3">
            <p>
              Already registered?{" "}
              <a href="/recruiter/login" className="text-decoration-none">
                Login here
              </a>
            </p>
          </div>
        </Form>
      </Card>
    </Container>
  );
}

export default RecruiterRegister;
