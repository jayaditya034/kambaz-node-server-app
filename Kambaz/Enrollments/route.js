// kambaz-node-server-app/Kambaz/Enrollments/route.js
import {
  enrollUserInCourse,
  unenrollUserFromCourse,
  findEnrollmentsForUser,
} from "./dao.js";

export default function EnrollmentRoutes(app) {
  const resolveUserId = (req, res) => {
    let { userId } = req.params;
    if (userId === "current") {
      const currentUser = req.session.currentUser;
      if (!currentUser) {
        res.sendStatus(401);
        return null;
      }
      userId = currentUser._id;
    }
    return userId;
  };

  // Enroll a user in a course
  app.post("/api/users/:userId/courses/:courseId", (req, res) => {
    const userId = resolveUserId(req, res);
    if (!userId) return;
    const { courseId } = req.params;
    enrollUserInCourse(userId, courseId);
    res.sendStatus(200);
  });

  // Unenroll a user from a course
  app.delete("/api/users/:userId/courses/:courseId", (req, res) => {
    const userId = resolveUserId(req, res);
    if (!userId) return;
    const { courseId } = req.params;
    unenrollUserFromCourse(userId, courseId);
    res.sendStatus(200);
  });

  // Get all enrollments for a user
  app.get("/api/users/:userId/enrollments", (req, res) => {
    const userId = resolveUserId(req, res);
    if (!userId) return;
    const enrollments = findEnrollmentsForUser(userId);
    res.json(enrollments);
  });
}
