
import React from "react";
import { Navbar, Nav, NavDropdown, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export function Navigationbar() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="px-3">
      <div className="container-fluid">

      
        <Navbar.Brand
          as={Link}
          to="/"
          className="d-flex align-items-center fw-bold text-light"
        >
          <h5 style={{ paddingTop: "2px" }}>Training and Placement Portal</h5>
        </Navbar.Brand>

        
        <Navbar.Toggle aria-controls="navbar-nav" />

        
        <Navbar.Collapse id="navbar-nav" className="justify-content-end">
          <Nav className="d-flex align-items-center gap-3">
            <Nav.Link as={Link} to="/" className="text-light fw-semibold">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/aboutus" className="text-light fw-semibold">
              AboutUs
            </Nav.Link>

            
            <NavDropdown
              title={<span className="text-light fw-semibold">Login</span>}
              id="login-dropdown"
              align="end"
            >
              <div className="d-flex flex-column px-2">
                <Button
                  as={Link}
                  to="/login/admin"
                  variant="outline-primary"
                  size="sm"
                  className="mb-1"
                >
                  Admin
                </Button>
                <Button
                  as={Link}
                  to="/login/recruiter"
                  variant="outline-success"
                  size="sm"
                  className="mb-1"
                >
                  Recruiter
                </Button>
                <Button
                  as={Link}
                  to="/login/student"
                  variant="outline-info"
                  size="sm"
                >
                  Student
                </Button>
              </div>
            </NavDropdown>

           
            <NavDropdown
              title={<span className="text-light fw-semibold">Register</span>}
              id="register-dropdown"
              align="end"
            >
              <div className="d-flex flex-column px-2">
                <Button
                  as={Link}
                  to="/register/admin"
                  variant="outline-primary"
                  size="sm"
                  className="mb-1"
                >
                  Admin
                </Button>
                <Button
                  as={Link}
                  to="/register/recruiter"
                  variant="outline-success"
                  size="sm"
                  className="mb-1"
                >
                  Recruiter
                </Button>
                <Button
                  as={Link}
                  to="/register/student"
                  variant="outline-info"
                  size="sm"
                >
                  Student
                </Button>
              </div>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </div>
    </Navbar>
    
    
  );
}
