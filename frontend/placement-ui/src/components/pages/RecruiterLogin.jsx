import React, { useState } from "react";
import { Container, Form, Button, Card, Alert } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom"; 

function RecruiterLogin() {
  const navigate = useNavigate(); 

  const [recruiter, setRecruiter] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState(null);
  const [variant, setVariant] = useState("danger");

 
  const handleChange = (e) => {
    setRecruiter({ ...recruiter, [e.target.name]: e.target.value });
  };

 
  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(recruiter.email)) {
      setVariant("warning");
      setMessage("Please enter a valid email address.");
      return false;
    }

    if (recruiter.password.length < 8) {
      setVariant("warning");
      setMessage("Password must be at least 8 characters long.");
      return false;
    }


    const strongPwd = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!strongPwd.test(recruiter.password)) {
      setVariant("warning");
      setMessage(
        "Password must include at least one uppercase letter, one lowercase letter, and one number."
      );
      return false;
    }

    return true;
  };

 
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const response = await axios.post(
        "http://localhost:6400/api/recruiter/login",
        recruiter
      );

      setVariant("success");
      setMessage(response.data.msg || "Login successful!");

      
      localStorage.setItem("recruiterToken", response.data.token);

      
      if (response.data.recruiter && response.data.recruiter.id) {
        localStorage.setItem("recruiterId", response.data.recruiter.id);
      }

      
      if (response.data.recruiter && response.data.recruiter.full_name) {
        localStorage.setItem("recruiterName", response.data.recruiter.full_name);
      } else {
        localStorage.setItem("recruiterName", recruiter.email);
      }

      
      setRecruiter({ email: "", password: "" });

      
      navigate("/recruiter/dashboard"); 
    } catch (error) {
      console.error("Login error:", error);

      if (error.response && error.response.data.msg) {
        const msg = error.response.data.msg;

        
        if (msg.includes("email does not exist")) {
          setMessage("Recruiter not found. Please register first.");
        } else if (msg.includes("invalid password")) {
          setMessage("Incorrect password. Please try again.");
        } else {
          setMessage(msg);
        }
      } else {
        setMessage("Something went wrong! Try again later.");
      }

      setVariant("danger");

    
      setRecruiter({ email: "", password: "" });
    }
  };

  return (
    <Container
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", paddingTop: "70px", paddingBottom: "50px" }}
    >
      <Card style={{ width: "25rem" }} className="p-4 shadow-lg">
        <h3 className="text-center mb-4">Recruiter Login</h3>

        {message && (
          <Alert variant={variant} onClose={() => setMessage(null)} dismissible>
            {message}
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          {/* Email */}
          <Form.Group className="mb-3" controlId="formEmail">
            <Form.Label>Email Address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your registered email"
              name="email"
              value={recruiter.email}
              onChange={handleChange}
              required
            />
          </Form.Group>

          {/* Password */}
          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter your password"
              name="password"
              value={recruiter.password}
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
              New Recruiter?{" "}
              <a href="/recruiter/register" className="text-decoration-none">
                Register here
              </a>
            </p>
          </div>
        </Form>
      </Card>
    </Container>
  );
}

export default RecruiterLogin;
