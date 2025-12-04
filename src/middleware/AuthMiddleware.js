import jwt from "jsonwebtoken";

//  Verify token for STUDENT
export function verifyStudentToken(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).send({ msg: "No token provided" });

  try {
    const decoded = jwt.verify(token, "hello1234");
    req.studentId = decoded.studentId; // attach student ID to request
    next(); // move to controller
  } catch (err) {
    return res.status(403).send({ msg: "Invalid or expired token" });
  }
}

//  Verify token for RECRUITER
export function verifyRecruiterToken(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).send({ msg: "No token provided" });

  try {
    const decoded = jwt.verify(token, "hello1234");
    req.recruiterId = decoded.recruiterId;
    next();
  } catch (err) {
    return res.status(403).send({ msg: "Invalid or expired token" });
  }
}

//  Verify token for ADMIN
export function verifyAdminToken(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).send({ msg: "No token provided" });

  try {
    const decoded = jwt.verify(token, "hello1234");
    req.adminId = decoded.adminId;
    next();
  } catch (err) {
    return res.status(403).send({ msg: "Invalid or expired token" });
  }
}
