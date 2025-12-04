import { getConnectionObject } from "../configs/DbConfigs.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function registerAdmin(request, response){
    try{
        const connection = getConnectionObject().promise();
        const data = request.body;
        const hashedPassword = await bcrypt.hash(data.password_hash, 10);
        const qry = `INSERT INTO admin (full_name, email, password_hash, contact_number)
        VALUES('${data.full_name}', '${data.email}', '${hashedPassword}', '${data.contact_number}')`;
        const [resultSet] = await connection.query(qry);
        if(resultSet.affectedRows === 1){
            response.status(200).send({message:'Admin registered'});
        }
         else{
            response.status(500).send({message:"Admin registration failed"});
            
        }
    }
    catch(error)
    {
        console.log(error);
        if(error.errno === 1062){
            response.status(400).send({message: 'Admin with this id already exists'});
        }
        else{
            response.status(500).send({message:"error"});
        }
    }
    
}





export async function AdminLogin(req, res) {
  try {
    const connection = getConnectionObject().promise();
    const { email, password } = req.body;

    const qry = `SELECT * FROM admin WHERE email = ?`;
    const [rows] = await connection.query(qry, [email]);

    if (rows.length === 0) {
      return res.status(400).send({ msg: "Login failed: email does not exist ❌" });
    }

    const admin = rows[0];

   
    const isMatch = await bcrypt.compare(password, admin.password_hash);

    if (!isMatch) {
      return res.status(401).send({ msg: "Login failed: invalid password" });
    }

    
    const token = jwt.sign({ adminId: admin.id }, "hello1234", { expiresIn: "1h" });

    res.status(200).send({
      msg: "Login successful",
      token,
      admin: {
        id: admin.id,
        full_name: admin.full_name,
        email: admin.email
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({ msg: "Internal server error" });
  }
}



export async function getAllStudents(req, res) {
  try {
    const connection = getConnectionObject().promise();
    const [rows] = await connection.query(`SELECT * FROM students ORDER BY created_at ASC`);
    res.status(200).json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching students", error });
  }
}



export async function getAllRecruiters(req, res) {
  try {
    const connection = getConnectionObject().promise();
    const [rows] = await connection.query(`SELECT * FROM recruiters ORDER BY created_at ASC`);
    res.status(200).json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching recruiters", error });
  }
}



export async function verifyRecruiter(req, res) {
  try {
    const connection = getConnectionObject().promise();
    const { recruiter_id } = req.params;

    const [result] = await connection.query(
      `UPDATE recruiters SET verified = 'yes' WHERE id = ?`,
      [recruiter_id]
    );

    if (result.affectedRows === 1) {
      res.status(200).json({ message: "Recruiter verified successfully" });
    } else {
      res.status(404).json({ message: "Recruiter not found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error verifying recruiter", error });
  }
}


export async function getAllJobs(req, res) {
  try {
    const connection = getConnectionObject().promise();
    const [rows] = await connection.query(`
      SELECT jobs.*, recruiters.company_name 
      FROM jobs
      JOIN recruiters ON jobs.recruiter_id = recruiters.id
      ORDER BY jobs.created_at ASC
    `);
    res.status(200).json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching jobs", error });
  }
}

export async function verifyJob(req, res) {
  try {
    const connection = getConnectionObject().promise();
    const { job_id } = req.params;

    const [result] = await connection.query(
      `UPDATE jobs SET verified = 'yes' WHERE id = ?`,
      [job_id]
    );

    if (result.affectedRows === 1) {
      res.status(200).json({ message: "Job verified successfully" });
    } else {
      res.status(404).json({ message: "Job not found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error verifying job", error });
  }
}


export async function getAllApplications(req, res) {
  try {
    const connection = getConnectionObject().promise();
    const [rows] = await connection.query(`
      SELECT 
        applications.id,
        students.full_name AS student_name,
        recruiters.company_name,
        jobs.title AS job_title,
        applications.status,
        applications.applied_at
      FROM applications
      JOIN students ON applications.student_id = students.id
      JOIN jobs ON applications.job_id = jobs.id
      JOIN recruiters ON jobs.recruiter_id = recruiters.id
      ORDER BY applications.applied_at DESC
    `);

    res.status(200).json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching applications", error });
  }
}



export async function updateApplicationStatus(req, res) {
  try {
    const connection = getConnectionObject().promise();
    const { id } = req.params;
    const { status } = req.body; // applied / reviewed / accepted / rejected

    const [result] = await connection.query(
      `UPDATE applications SET status = ? WHERE id = ?`,
      [status, id]
    );

    if (result.affectedRows === 1) {
      res.status(200).json({ message: "Application status updated" });
    } else {
      res.status(404).json({ message: "Application not found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating status", error });
  }
}

