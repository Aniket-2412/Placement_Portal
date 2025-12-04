import express from 'express';
import cors from "cors";
import { ConnectDb } from './src/configs/DbConfigs.js';

//Import middleware
import {
  verifyStudentToken,
  verifyRecruiterToken,
  verifyAdminToken
} from "./src/middleware/AuthMiddleware.js"; // adjust path if different

// ADMIN CONTROLLERS
import {
  registerAdmin,
  AdminLogin,
  getAllStudents,
  getAllRecruiters,
  verifyRecruiter,
  getAllJobs,
  verifyJob,
  getAllApplications,
  updateApplicationStatus
} from "./src/controllers/AdminController.js";

// RECRUITER CONTROLLERS
import {
  registerRecruiter,
  RecruiterLogin,
  postJob,
  deleteJob,
  getRecruiterJobs,
  getStudentListByJobId
} from "./src/controllers/RecruiterController.js";

// STUDENT CONTROLLERS
import {
  registerStudent,
  StudentLogin,
  getStudentProfile,
  getStudentApplications
} from "./src/controllers/StudentsControllers.js";

// JOB CONTROLLERS
import {
  getJobsByRecruiter,
  getJobById,
  updateJob,
  getVerifiedAllJobs
} from "./src/controllers/JobController.js";

// APPLICATION CONTROLLERS
import { applyForJob } from "./src/controllers/ApplicationController.js";

const app = express();
const PORT = 6400;

app.use(cors());
app.use(express.json());


app.post("/api/admin/register", registerAdmin);
app.post("/api/admin/login", AdminLogin);


app.get("/api/admin/students", verifyAdminToken, getAllStudents);
app.get("/api/admin/recruiters", verifyAdminToken, getAllRecruiters);
app.put("/api/admin/recruiters/verify/:recruiter_id", verifyAdminToken, verifyRecruiter);
app.get("/api/admin/jobs", verifyAdminToken, getAllJobs);
app.put("/api/admin/jobs/verify/:job_id", verifyAdminToken, verifyJob);
app.get("/api/admin/applications", verifyAdminToken, getAllApplications);
app.put("/api/admin/applications/:id", verifyAdminToken, updateApplicationStatus);


app.post("/api/recruiter/register", registerRecruiter);
app.post("/api/recruiter/login", RecruiterLogin);


app.post("/api/recruiter/jobs", verifyRecruiterToken, postJob);
app.delete("/api/recruiter/jobs/:id", verifyRecruiterToken, deleteJob);
app.get("/api/recruiter/:id/jobs", verifyRecruiterToken, getRecruiterJobs);
app.get("/recruiter/job/:jobId/students", verifyRecruiterToken, getStudentListByJobId);


app.post("/api/students/register", registerStudent);
app.post("/api/students/login", StudentLogin);


app.get("/api/students/:id", verifyStudentToken, getStudentProfile);
app.get("/api/students/:id/applications", verifyStudentToken, getStudentApplications);


app.get("/api/jobs", getVerifiedAllJobs);
app.get("/api/jobs/:id", getJobById);


app.get("/api/jobs/recruiter/:recruiterId", verifyRecruiterToken, getJobsByRecruiter);
app.put("/api/jobs/:id", verifyRecruiterToken, updateJob);


app.post("/api/applications", verifyStudentToken, applyForJob);


app.listen(6400, () => {
  ConnectDb();
  console.log(`Server running on http://localhost:6400`);
});

app.get("/", (req, res) => {
  res.send("Training & Placement Applications API is running successfully!");
});
