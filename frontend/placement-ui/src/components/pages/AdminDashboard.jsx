import React, { useState } from "react";
import "./AdminDashboard.css";
import {
  FaBars,
  FaUserGraduate,
  FaUsers,
  FaBriefcase,
  FaClipboardList,
  FaTachometerAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [isOpen, setIsOpen] = useState(true);
  const toggleSidebar = () => setIsOpen(!isOpen);

  const navigate = useNavigate();

  const handleJobsClick = () => {
    navigate("/admin/jobs");
  };

  const handleStudentsClick = () => {
    navigate("/admin/student-list");
  };

  const handleRecruitersClick = () => {
    navigate("/admin/recruiter-list");
  };

  return (
    <div className="admin-dashboard">
    
      <div className="top-navbar">
        <h4>Admin Dashboard</h4>
        <FaBars className="menu-icon" onClick={toggleSidebar} />
      </div>

    
      <div className={`sidebar ${isOpen ? "open" : "collapsed"}`}>
        <ul>
          <li>
            <FaTachometerAlt /> Dashboard
          </li>

         
          <li onClick={handleStudentsClick} className="clickable">
            <FaUserGraduate /> Students List
          </li>

         
          <li onClick={handleRecruitersClick} className="clickable">
            <FaUsers /> Recruiters List
          </li>

        
          <li onClick={handleJobsClick} className="clickable">
            <FaBriefcase /> Jobs
          </li>

          <li>
            
          </li>
        </ul>
      </div>

     
      <div className="main-content">
        <h2>Welcome, Admin!!</h2>
        <p>Select an option from the sidebar to manage data.</p>
      </div>
    </div>
  );
}

export default AdminDashboard;
