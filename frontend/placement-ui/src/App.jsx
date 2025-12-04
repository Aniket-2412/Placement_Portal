import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom"
import { Navigationbar } from "./components/Navigationbar"
import './App.css';

import Home from "./components/Home";
import AboutUs from "./components/pages/AboutUs";
import AdminRegister from "./components/pages/AdminRegister";
import AdminLogin from "./components/pages/AdminLogin";
import StudentRegister from "./components/pages/StudentRegister";
import StudentLogin from "./components/pages/StudentLogin";
import RecruiterRegister from "./components/pages/RecruiterRegister";
import RecruiterLogin from "./components/pages/RecruiterLogin";
import AdminDashboard from "./components/pages/AdminDashboard";
import StudentList from "./components/pages/AdminPages/Students";
import JobVerification from "./components/pages/AdminPages/JobVerification";
import AllRecruiterList from "./components/pages/AdminPages/Recruiters";
import StudentDashboard from "./components/pages/StudentPages/StudentDashboard";
import CurrentOpenings from "./components/pages/StudentPages/CurrentOpenings";
import JobDescription from "./components/pages/StudentPages/JobDescription";
import StudentProfile from "./components/pages/StudentPages/StudentProfile";
import RecruiterDashboard from "./components/pages/RecruiterPages/RecruiterDashboard";
import GetRecruiterJobs from "./components/pages/RecruiterPages/GetRecruiterJobs";
import PostJob from "./components/pages/RecruiterPages/PostJob";
import AllRecruiterStudent from "./components/pages/RecruiterPages/AllRecruiterStudent";


function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem("adminLoggedIn"); 
  return isLoggedIn ? children : <Navigate to="/login/admin" replace />;
}

function StudentProtectedRoute({ children }) {
  const token = localStorage.getItem("studentToken");
  return token ? children : <Navigate to="/login/student" replace />;
}


function App() {
  return (
    <BrowserRouter>
      <Navigationbar />

      
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/register/admin" element={<AdminRegister />} />
        <Route path="/login/admin" element={<AdminLogin />} />
        <Route path="/register/student" element={<StudentRegister />} />
        <Route path="/login/student" element={<StudentLogin />} />
        <Route path="/register/recruiter" element={<RecruiterRegister />} />
        <Route path="/login/recruiter" element={<RecruiterLogin />} />
        <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/jobs" element={<ProtectedRoute><JobVerification /></ProtectedRoute>} />
        <Route path="/admin/student-list" element={<StudentList />} />
        <Route path="/admin/recruiter-list" element={<AllRecruiterList />} />
        <Route path="/student/dashboard" element={<StudentProtectedRoute><StudentDashboard /></StudentProtectedRoute>} />
        <Route path="/student/current-openings" element={<CurrentOpenings />} />
         <Route path="/student/job/:id" element={<JobDescription />} />
        <Route path="/student/profile" element={<StudentProfile />} />
        <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
         <Route path="/recruiter/my-jobs"element={ <ProtectedRoute><GetRecruiterJobs /> </ProtectedRoute> } />
      <Route path="/recruiter/post-job"element={<ProtectedRoute><PostJob /></ProtectedRoute> }/>
       <Route path="/recruiter/job/:jobId/students" element={<AllRecruiterStudent />} />
       
       </Routes>

       

    </BrowserRouter>

  )
}

export default App