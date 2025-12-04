import React, { useState } from "react";
import { Container, Form, Button, Card, Alert } from "react-bootstrap";
import axios from "axios";

function StudentRegister() {
  const [student, setStudent] = useState({
    full_name: "",
    email: "",
    password_hash: "",
    cgpa: "",
    resume_link: "",
    graduation_year: "",
    contact_number: "",
  });

  const [message, setMessage] = useState(null);
  const [variant, setVariant] = useState("success");
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };


  const validateForm = () => {
    const newErrors = {};

  
    if (!/^[A-Za-z\s]{3,}$/.test(student.full_name.trim())) {
      newErrors.full_name = "Full name must contain only letters (min 3 characters).";
    }

    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    
    if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
        student.password_hash
      )
    ) {
      newErrors.password_hash =
        "Password must be at least 8 characters and include uppercase, lowercase, number, and special character.";
    }

   
    if (student.cgpa && !/^(10(\.0{1,2})?|[0-9](\.[0-9]{1,2})?)$/.test(student.cgpa)) {
      newErrors.cgpa = "Enter a valid CGPA between 0.00 and 10.00.";
    }

   
    if (student.resume_link && !/^https?:\/\/[^\s$.?#].[^\s]*$/.test(student.resume_link)) {
      newErrors.resume_link = "Enter a valid resume link (starting with http or https).";
    }

    
    if (student.graduation_year && !/^(20[2-3][0-9])$/.test(student.graduation_year)) {
      newErrors.graduation_year = "Enter a valid graduation year (2020–2039).";
    }

    if (!/^[0-9]{10}$/.test(student.contact_number.trim())) {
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
      const response = await axios.post("http://localhost:6400/api/students/register", student);

      setVariant("success");
      setMessage(response.data.message || "Student registration successful!");
      setStudent({
        full_name: "",
        email: "",
        password_hash: "",
        cgpa: "",
        resume_link: "",
        graduation_year: "",
        contact_number: "",
      });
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
  className="d-flex justify-content-center align-items-start"
  style={{ minHeight: "100vh", paddingTop: "40px", paddingBottom: "50px" }}
   >

      <Card style={{ width: "28rem" }} className="p-4 shadow-lg">
        <h3 className="text-center mb-4">Student Registration</h3>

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
              value={student.full_name}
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
              value={student.email}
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
              value={student.password_hash}
              onChange={handleChange}
              isInvalid={!!errors.password_hash}
            />
            <Form.Control.Feedback type="invalid">{errors.password_hash}</Form.Control.Feedback>
          </Form.Group>

        
          <Form.Group className="mb-3" controlId="formCGPA">
            <Form.Label>CGPA</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your CGPA"
              name="cgpa"
              value={student.cgpa}
              onChange={handleChange}
              isInvalid={!!errors.cgpa}
            />
            <Form.Control.Feedback type="invalid">{errors.cgpa}</Form.Control.Feedback>
          </Form.Group>

        
          <Form.Group className="mb-3" controlId="formResumeLink">
            <Form.Label>Resume Link</Form.Label>
            <Form.Control
              type="text"
              placeholder="Paste your resume link (Google Drive, etc.)"
              name="resume_link"
              value={student.resume_link}
              onChange={handleChange}
              isInvalid={!!errors.resume_link}
            />
            <Form.Control.Feedback type="invalid">{errors.resume_link}</Form.Control.Feedback>
          </Form.Group>

        
          <Form.Group className="mb-3" controlId="formGraduationYear">
            <Form.Label>Graduation Year</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your graduation year (e.g. 2026)"
              name="graduation_year"
              value={student.graduation_year}
              onChange={handleChange}
              isInvalid={!!errors.graduation_year}
            />
            <Form.Control.Feedback type="invalid">
              {errors.graduation_year}
            </Form.Control.Feedback>
          </Form.Group>

        
          <Form.Group className="mb-3" controlId="formContact">
            <Form.Label>Contact Number</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter contact number"
              name="contact_number"
              value={student.contact_number}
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
        </Form>
      </Card>
    </Container>
  );
}

export default StudentRegister;
