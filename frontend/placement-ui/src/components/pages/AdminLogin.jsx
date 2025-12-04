import React, { useState } from "react";
import { Container, Form, Button, Card, Alert } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [admin, setAdmin] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState(null);
  const [variant, setVariant] = useState("danger");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

   localStorage.setItem("adminLoggedIn", "true");

 
  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!emailRegex.test(admin.email)) {
      setVariant("warning");
      setMessage("Please enter a valid email address.");
      return false;
    }

    if (!passRegex.test(admin.password)) {
      setVariant("warning");
      setMessage(
        "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character."
      );
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const response = await axios.post("http://localhost:6400/api/admin/login", admin);

      setVariant("success");
      setMessage(response.data.msg);
        setTimeout(() => {
        navigate("/admin/dashboard");
      }, 1000)

      
      localStorage.setItem("adminToken", response.data.token);
      localStorage.setItem("adminName", response.data.admin.full_name);

      
      setAdmin({ email: "", password: "" });

      
    } catch (error) {
      console.error(error);

      if (error.response && error.response.data.msg) {
        const msg = error.response.data.msg;
        if (msg.includes("email does not exist")) {
          setMessage("Admin not found. Please register first.");
        } else if (msg.includes("invalid password")) {
          setMessage("Incorrect password. Please try again.");
        } else {
          setMessage(msg);
        }
      } else {
        setMessage("Something went wrong! Try again later.");
      }

      setVariant("danger");

      
      setAdmin({ email: "", password: "" });
    }
  };

  return (
    <Container
      className="d-flex justify-content-center align-items-center"
      style={{ height: "100vh" }}
    >
      <Card style={{ width: "25rem" }} className="p-4 shadow-lg">
        <h3 className="text-center mb-4">Admin Login</h3>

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
              value={admin.email}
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
              value={admin.password}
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
              New Admin?{" "}
              <a href="/admin/register" className="text-decoration-none">
                Register here
              </a>
            </p>
          </div>
        </Form>
      </Card>
    </Container>
  );
}

export default AdminLogin;
