import { getConnectionObject } from "../configs/DbConfigs.js";

export async function applyForJob(request, response) {
  try {
    const connection = getConnectionObject().promise();
    const data = request.body;

  
    const checkQry = `SELECT * FROM applications WHERE student_id=${data.student_id} AND job_id=${data.job_id}`;
    const [existing] = await connection.query(checkQry);

    if (existing.length > 0) {
      return response
        .status(400)
        .send({ message: "You have already applied for this job" });
    }

    const qry = `INSERT INTO applications (student_id, job_id, status) 
                 VALUES (${data.student_id}, ${data.job_id}, '${data.status || "applied"}')`;

    const [resultSet] = await connection.query(qry);

    if (resultSet.affectedRows === 1) {
      response.status(200).send({ message: "Job application submitted successfully" });
    } else {
      response.status(500).send({ message: "Failed to submit application" });
    }
  } catch (error) {
    console.error(error);
    response.status(500).send({ message: "Error applying for job" });
  }
}



