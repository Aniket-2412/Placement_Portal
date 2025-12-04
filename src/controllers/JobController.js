import { getConnectionObject } from "../configs/DbConfigs.js";


export async function getJobsByRecruiter(request, response) {
  try {
    const connection = getConnectionObject().promise();
    const recruiterId = request.params.recruiterId;

    const qry = `SELECT * FROM jobs WHERE recruiter_id=${recruiterId} ORDER BY created_at DESC`;
    const [rows] = await connection.query(qry);

    if (rows.length === 0) {
      return response.status(200).send({ message: "No jobs found for this recruiter" });
    }

    response.status(200).send(rows);
  } catch (error) {
    console.error(error);
    response.status(500).send({ message: "Error fetching recruiter jobs" });
  }
}


export async function getJobById(request, response) {
  try {
    const connection = getConnectionObject().promise();
    const jobId = request.params.id;

    const qry = `
      SELECT j.*, r.company_name, r.full_name AS recruiter_name 
      FROM jobs j 
      JOIN recruiters r ON j.recruiter_id = r.id 
      WHERE j.id=${jobId}`;

    const [rows] = await connection.query(qry);

    if (rows.length === 0) {
      return response.status(404).send({ message: "Job not found" });
    }

    response.status(200).send(rows[0]);
  } catch (error) {
    console.error(error);
    response.status(500).send({ message: "Error fetching job details" });
  }
}


export async function updateJob(request, response) {
  try {
    const connection = getConnectionObject().promise();
    const jobId = request.params.id;
    const data = request.body;

    const qry = `
      UPDATE jobs 
      SET 
        title='${data.title}', 
        description='${data.description}', 
        location='${data.location}', 
        salary_range='${data.salary_range}', 
        skills_required='${data.skills_required}'
      WHERE id=${jobId}`;

    const [resultSet] = await connection.query(qry);

    if (resultSet.affectedRows === 1) {
      response.status(200).send({ message: "Job updated successfully" });
    } else {
      response.status(404).send({ message: "Job not found or no changes made" });
    }
  } catch (error) {
    console.error(error);
    response.status(500).send({ message: "Error updating job" });
  }
}


export async function getVerifiedAllJobs(req, res) {
  try {
    const connection = getConnectionObject().promise();

    
    const [rows] = await connection.query(`
      SELECT * 
      FROM jobs
      WHERE verified = 'yes'
      ORDER BY created_at ASC
    `);

    res.status(200).json(rows);
  } catch (error) {
    console.error("Error fetching verified jobs:", error);
    res.status(500).json({
      message: "Error fetching verified jobs",
      error: error.message,
    });
  }
}
