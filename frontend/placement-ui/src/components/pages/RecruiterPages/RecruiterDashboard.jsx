import React from "react";
import { Navbar, Nav, Container, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function RecruiterDashboard() {
  const navigate = useNavigate();

  const recruiterName = localStorage.getItem("recruiterName") || "Recruiter";
  const recruiterId = localStorage.getItem("recruiterId");


  const handleLogout = () => {
    localStorage.removeItem("recruiterToken");
    localStorage.removeItem("recruiterName");
    localStorage.removeItem("recruiterId");
    navigate("/"); 
  };


  const handleHomeClick = () => {
    const token = localStorage.getItem("recruiterToken");
    if (token) {
      navigate("/recruiter/dashboard"); 
    } else {
      navigate("/"); 
    }
  };

  return (
    <>
      
      <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
        <Container>
          <Navbar.Brand href="#" className="text-light">
           Training and Placement Portal
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
           

            <Nav className="mx-auto" style={{ gap: "2rem" }}>
              <Nav.Link onClick={handleHomeClick} className="text-light">
                Home
              </Nav.Link>
              <Nav.Link
                onClick={() => navigate("/recruiter/my-jobs")}
                className="text-light"
              >
                Recruiter Dashboard
              </Nav.Link>
              <Nav.Link
                onClick={() => navigate("/recruiter/my-jobs")}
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
    
    

     
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "calc(100vh - 56px)", 
        }}
      >
        <Card
          style={{ width: "20rem", height: "25rem" }} 
          className="p-4 shadow-lg text-center d-flex justify-content-center align-items-center"
        >
          <Card.Body>
            <Card.Title style={{ fontSize: "2rem" }}>
              Welcome, {recruiterName}!
            </Card.Title>
            <Card.Text style={{ fontSize: "1.2rem" }}>
              Your Recruiter ID: {recruiterId} <br />
              Start posting jobs and manage your applications from here.
            </Card.Text>
          </Card.Body>
        </Card>
      </div>
    </>
  );
}

export default RecruiterDashboard;
