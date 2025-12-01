// kambaz-node-server-app/Kambaz/Assignments/routes.js
import * as assignmentsDao from "./dao.js";

export default function AssignmentRoutes(app) {
  // GET /api/courses/:courseId/assignments
  const findAssignmentsForCourse = async (req, res) => {
    try {
      const { courseId } = req.params;
      const assignments =
        await assignmentsDao.findAssignmentsForCourse(courseId);
      res.json(assignments);
    } catch (err) {
      console.error("findAssignmentsForCourse error:", err);
      res.status(500).json({ message: err.message });
    }
  };

  // GET /api/assignments/:assignmentId
  const findAssignmentById = async (req, res) => {
    try {
      const { assignmentId } = req.params;
      const assignment = await assignmentsDao.findAssignmentById(assignmentId);
      if (!assignment) {
        res.status(404).json({ message: "Assignment not found" });
        return;
      }
      res.json(assignment);
    } catch (err) {
      console.error("findAssignmentById error:", err);
      res.status(500).json({ message: err.message });
    }
  };

  // POST /api/courses/:courseId/assignments
  const createAssignmentForCourse = async (req, res) => {
    try {
      const { courseId } = req.params;
      const payload = {
        ...req.body,
        course: courseId, // ensure course is set
      };
      const newAssignment = await assignmentsDao.createAssignment(payload);
      res.json(newAssignment);
    } catch (err) {
      console.error("createAssignmentForCourse error:", err);
      res.status(500).json({ message: err.message });
    }
  };

  // DELETE /api/assignments/:assignmentId
  const deleteAssignment = async (req, res) => {
    try {
      const { assignmentId } = req.params;
      await assignmentsDao.deleteAssignment(assignmentId);
      res.sendStatus(204);
    } catch (err) {
      console.error("deleteAssignment error:", err);
      res.status(500).json({ message: err.message });
    }
  };

  // PUT /api/assignments/:assignmentId
  const updateAssignment = async (req, res) => {
    try {
      const { assignmentId } = req.params;
      const assignmentUpdates = req.body;
      const updatedAssignment = await assignmentsDao.updateAssignment(
        assignmentId,
        assignmentUpdates
      );
      if (!updatedAssignment) {
        res.status(404).json({ message: "Assignment not found" });
        return;
      }
      res.json(updatedAssignment);
    } catch (err) {
      console.error("updateAssignment error:", err);
      res.status(500).json({ message: err.message });
    }
  };

  app.get("/api/courses/:courseId/assignments", findAssignmentsForCourse);
  app.get("/api/assignments/:assignmentId", findAssignmentById);
  app.post("/api/courses/:courseId/assignments", createAssignmentForCourse);
  app.delete("/api/assignments/:assignmentId", deleteAssignment);
  app.put("/api/assignments/:assignmentId", updateAssignment);
}
