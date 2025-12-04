import React, { useState } from "react";
import { Container, Form, Button, Card, Alert } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function StudentLogin() {
  const [student, setStudent] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState(null);
  const [variant, setVariant] = useState("danger");
    const navigate = useNavigate();

  
  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

 
  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(student.email)) {
      setVariant("warning");
      setMessage("Please enter a valid email address.");
      return false;
    }

    if (student.password.length < 6) {
      setVariant("warning");
      setMessage("Password must be at least 6 characters long.");
      return false;
    }

    return true;
  };

 
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const response = await axios.post(
        "http://localhost:6400/api/students/login", 
        student
      );

      setVariant("success");
      setMessage(response.data.msg || "Login successful!");

     
      localStorage.setItem("studentToken", response.data.token);

      if (response.data.student && response.data.student.full_name) {
        localStorage.setItem("studentName", response.data.student.full_name);
      } else {
      
        localStorage.setItem("studentName", student.email);
      }
        if (response.data.student && response.data.student.id) {
      localStorage.setItem("studentId", response.data.student.id);
    }


      setStudent({ email: "", password: "" });

  
      navigate("/student/dashboard");
    } catch (error) {
      console.error("Login error:", error);

      if (error.response && error.response.data.msg) {
        const msg = error.response.data.msg;

       
        if (msg.includes("email does not exist")) {
          setMessage("Student not found. Please register first.");
        } else if (msg.includes("invalid password")) {
          setMessage("Incorrect password. Please try again.");
        } else {
          setMessage(msg);
        }
      } else {
        setMessage("Something went wrong! Try again later.");
      }

      setVariant("danger");

    
      setStudent({ email: "", password: "" });
    }
  };

  return (
    <Container
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", paddingTop: "70px", paddingBottom: "50px" }}
    >
      <Card style={{ width: "25rem" }} className="p-4 shadow-lg">
        <h3 className="text-center mb-4">Student Login</h3>

        {message && (
          <Alert variant={variant} onClose={() => setMessage(null)} dismissible>
            {message}
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
         
          <Form.Group className="mb-3" controlId="formEmail">
            <Form.Label>Email Address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              name="email"
              value={student.email}
              onChange={handleChange}
              required
            />
          </Form.Group>

        
          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter your password"
              name="password"
              value={student.password}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <div className="d-grid">
            <Button variant="primary" type="submit">
              Login
            </Button>
          </div>

          <div className="text-center mt-3">
            <p>
              New Student?{" "}
              <a href="/student/register" className="text-decoration-none">
                Register here
              </a>
            </p>
          </div>
        </Form>
      </Card>
    </Container>
  );
}

export default StudentLogin;
