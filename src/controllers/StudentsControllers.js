import { getConnectionObject } from "../configs/DbConfigs.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

export async function registerStudent(request, response){
    try{
        const connection = getConnectionObject().promise();
        const data = request.body;
        const hashedPassword = await bcrypt.hash(data.password_hash, 10);
        const qry = `INSERT INTO students  (full_name, email, password_hash, cgpa, resume_link, graduation_year, contact_number)
          VALUES('${data.full_name}', '${data.email}', '${hashedPassword}', ${data.cgpa}, '${data.resume_link}', '${data.graduation_year}', '${data.contact_number}')`;
        const [resultSet] = await connection.query(qry);
        if(resultSet.affectedRows === 1){
            response.status(200).send({message:'Student registered'});
        }
         else{
            response.status(500).send({message:"Student registration failed"});
            
        }
    }
    catch(error)
    {
        console.log(error);
        if(error.errno === 1062){
            response.status(400).send({message: 'Student with this id already exists'});
        }
        else{
            response.status(500).send({message:"error"});
        }
    }
    
}
  
export async function StudentLogin(req, res) {
  try {
    const connection = getConnectionObject().promise();
    const { email, password } = req.body;

    const qry = `SELECT * FROM students WHERE email = ?`;
    const [rows] = await connection.query(qry, [email]);

    if (rows.length === 0) {
      return res.status(401).send({ msg: "Login failed: Email not found" });
    }

    const isMatch = await bcrypt.compare(password, rows[0].password_hash);
    if (!isMatch) {
      return res.status(401).send({ msg: "Login failed: Invalid password" });
    }

    const token = jwt.sign({ studentId: rows[0].id }, "hello1234", { expiresIn: "2h" });

   
    res.status(200).send({
      token,
      msg: "Login successful",
      student: {
        id: rows[0].id,
        full_name: rows[0].full_name,
        email: rows[0].email
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).send({ msg: "Error during login", error });
  }
}


export async function getStudentProfile(req, res) {
  try {
    const connection = getConnectionObject().promise();
    const studentId = req.params.id; 

    const qry = `SELECT id, full_name, email, cgpa, resume_link, graduation_year, contact_number, created_at 
                 FROM students WHERE id=${studentId}`;

    const [rows] = await connection.query(qry);

    if (rows.length === 0) {
      return res.status(404).send({ message: "Student not found" });
    }

    res.status(200).send(rows[0]);
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Error fetching student profile" });
  }
}

export async function getStudentApplications(req, res) {
  try {
    const connection = getConnectionObject().promise();
    const studentId = req.params.id; 

    const qry = `
      SELECT 
        a.id AS application_id,
        a.status,
        a.applied_at,
        j.title AS job_title
      FROM applications a
      JOIN jobs j ON a.job_id = j.id
      WHERE a.student_id = ?
      ORDER BY a.applied_at DESC
    `;

    
    const [rows] = await connection.query(qry, [studentId]);

    if (rows.length === 0) {
      return res.status(200).send({ message: "No applications found for this student" });
    }

    res.status(200).send(rows);
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Error fetching student applications" });
  }
}
