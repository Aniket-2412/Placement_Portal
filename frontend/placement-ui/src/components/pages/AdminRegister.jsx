import React, { useState } from "react";
import { Container, Form, Button, Card, Alert } from "react-bootstrap";
import axios from "axios";

function AdminRegister() {
  const [admin, setAdmin] = useState({
    full_name: "",
    email: "",
    password_hash: "",
    contact_number: "",
  });

  const [message, setMessage] = useState(null);
  const [variant, setVariant] = useState("success");
  const [errors, setErrors] = useState({}); // store validation errors

  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  // ✅ REGEX VALIDATIONS
  const validateForm = () => {
    const newErrors = {};

    // Full name: only letters and spaces, min 3 chars
    if (!/^[A-Za-z\s]{3,}$/.test(admin.full_name.trim())) {
      newErrors.full_name = "Full name must contain only letters (min 3 characters).";
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(admin.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    // Password: min 8 chars, one uppercase, one lowercase, one number, one special char
    if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
        admin.password_hash
      )
    ) {
      newErrors.password_hash =
        "Password must be at least 8 characters and include uppercase, lowercase, number, and special character.";
    }

    // Contact: exactly 10 digits
    if (!/^[0-9]{10}$/.test(admin.contact_number.trim())) {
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
      const response = await axios.post("http://localhost:6400/api/admin/register", admin);

      setVariant("success");
      setMessage(response.data.message || "Registration successful!");
      setAdmin({ full_name: "", email: "", password_hash: "", contact_number: "" });
      setErrors({});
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
      className="d-flex justify-content-center align-items-center"
      style={{ height: "100vh" }}
    >
      <Card style={{ width: "25rem" }} className="p-4 shadow-lg">
        <h3 className="text-center mb-4">Admin Registration</h3>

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
              value={admin.full_name}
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
              value={admin.email}
              onChange={handleChange}
              isInvalid={!!errors.email}
            />
            <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
          </Form.Group>

        
          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter a secure password"
              name="password_hash"
              value={admin.password_hash}
              onChange={handleChange}
              isInvalid={!!errors.password_hash}
            />
            <Form.Control.Feedback type="invalid">{errors.password_hash}</Form.Control.Feedback>
          </Form.Group>

          
          <Form.Group className="mb-3" controlId="formContact">
            <Form.Label>Contact Number</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter contact number"
              name="contact_number"
              value={admin.contact_number}
              onChange={handleChange}
              isInvalid={!!errors.contact_number}
            />
            <Form.Control.Feedback type="invalid">{errors.contact_number}</Form.Control.Feedback>
          </Form.Group>

          <div className="d-grid">
            <Button variant="success" type="submit">
              Register
            </Button>
          </div>
        </Form>
      </Card>
    </Container>
  );
}

export default AdminRegister;
