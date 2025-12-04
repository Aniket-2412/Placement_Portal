import { getConnectionObject } from "../configs/DbConfigs.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
//import { compareSync, hashSync } from "bcrypt";

export async function registerRecruiter(request, response){
    try{
        const connection = getConnectionObject().promise();
        const data = request.body;
        const hashedPassword = await bcrypt.hash(data.password_hash, 10);
        const qry = `INSERT INTO recruiters (full_name, email, password_hash, company_name, company_address, contact_number)
        VALUES('${data.full_name}', '${data.email}', '${hashedPassword}', '${data.company_name}', '${data.company_address}', '${data.contact_number}')`;
        const [resultSet] = await connection.query(qry);
        if(resultSet.affectedRows === 1){
            response.status(200).send({message:'Recruiter registered'});
        }
         else{
            response.status(500).send({message:"Recruiter registration failed"});
            
        }
    }
    catch(error)
    {
        console.log(error);
        if(error.errno === 1062){
            response.status(400).send({message: 'Recruiter with this id already exists'});
        }
        else{
            response.status(500).send({message:"error"});
        }
    }
    
}
  
export async function RecruiterLogin(req, res) {
  try {
    const connection = getConnectionObject().promise();
    const { email, password } = req.body;

    const qry = `SELECT * FROM recruiters WHERE email = ?`;
    const [rows] = await connection.query(qry, [email]);

    if (rows.length === 0) {
      return res.status(404).send({ msg: "Login failed, email doesn't exist" });
    }

    const recruiter = rows[0];
    const isPasswordValid = await bcrypt.compare(password, recruiter.password_hash);

    if (!isPasswordValid) {
      return res.status(401).send({ msg: "Invalid password" });
    }

    const token = jwt.sign({ recruiterId: recruiter.id }, "hello1234", { expiresIn: "2h" });

    // ✅ Include recruiter info in response
    res.status(200).send({
      token,
      msg: "Login successful",
      recruiter: {
        id: recruiter.id,
        full_name: recruiter.full_name,
        email: recruiter.email
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).send({ msg: "Error during login" });
  }
}



export async function postJob(request, response) {
  try {
    const connection = getConnectionObject().promise();
    const data = request.body;

    const qry = `INSERT INTO jobs (recruiter_id, title, description, location, salary_range, skills_required, verified)
                 VALUES (${data.recruiter_id}, '${data.title}', '${data.description}', '${data.location}', '${data.salary_range}', '${data.skills_required}', '${data.verified || "no"}')`;

    const [resultSet] = await connection.query(qry);

    if (resultSet.affectedRows === 1) {
      response.status(200).send({ message: "Job posted successfully, awaiting admin verification" });
    } else {
      response.status(500).send({ message: "Failed to post job" });
    }
  } catch (error) {
    console.log(error);
    response.status(500).send({ message: "Error posting job", error });
  }
}

export async function deleteJob(request, response) {
  try {
    const connection = getConnectionObject();
    const jobId = request.params.id;

    const qry = `DELETE FROM jobs WHERE id=${jobId}`;
    const [resultSet] = await connection.query(qry);

    if (resultSet.affectedRows === 1) {
      response.status(200).send({ message: "Job deleted successfully" });
    } else {
      response.status(404).send({ message: "Job not found" });
    }
  } catch (error) {
    console.error(error);
    response.status(500).send({ message: "Error deleting job" });
  }
}




export async function getRecruiterJobs(req, res) {
  try {
    const connection = getConnectionObject().promise();
    const recruiterId = req.params.id; 
    const qry = `
      SELECT 
        j.id AS job_id,
        j.title AS job_title,
        j.location,
        j.salary_range,
        j.created_at
      FROM jobs j
      WHERE j.recruiter_id = ?
      ORDER BY j.created_at ASC
    `;

   
    const [rows] = await connection.query(qry, [recruiterId]);

    if (rows.length === 0) {
      return res.status(200).send({ message: "No jobs posted by this recruiter" });
    }

    res.status(200).send(rows); 
  } catch (error) {
    console.error("Error fetching recruiter jobs:", error);
    res.status(500).send({ message: "Error fetching recruiter jobs" });
  }
}

export async function getStudentListByJobId(req, res) {
  try {
    const connection = getConnectionObject().promise();

    
    const jobId = req.params.jobId;

   
    const query = `
      SELECT 
        s.id AS student_id,
        s.full_name,
        s.email,
        s.cgpa,
        s.resume_link,
        s.graduation_year,
        s.contact_number,
        a.status,
        a.applied_at
      FROM 
        applications AS a
      JOIN 
        students AS s 
      ON 
        a.student_id = s.id
      WHERE 
        a.job_id = ?;
    `;

    
    const [rows] = await connection.query(query, [jobId]);

    if (rows.length === 0) {
      return res.status(200).send({ message: "No students applied for this job." });
    }

    res.status(200).send(rows);
  } catch (error) {
    console.error("Error fetching student list by job ID:", error);
    res.status(500).send({ message: "Error fetching student list." });
  }
}
