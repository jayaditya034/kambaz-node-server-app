// kambaz-node-server-app/Kambaz/Assignments/dao.js
import assignmentModel from "./model.js";

// All assignments for a course
export async function findAssignmentsForCourse(courseId) {
  return assignmentModel.find({ course: courseId });
}

// Single assignment by id
export async function findAssignmentById(assignmentId) {
  return assignmentModel.findById(assignmentId);
}

// Create a new assignment (let Mongo generate _id)
export async function createAssignment(assignment) {
  // Drop any _id the client might send (e.g., "")
  const { _id, ...rest } = assignment;
  return assignmentModel.create(rest);
}

// Delete one assignment
export async function deleteAssignment(assignmentId) {
  return assignmentModel.deleteOne({ _id: assignmentId });
}

// Update one assignment and return the updated doc
export async function updateAssignment(assignmentId, assignmentUpdates) {
  // Don’t overwrite _id by accident
  const { _id, ...rest } = assignmentUpdates;
  return assignmentModel.findByIdAndUpdate(
    assignmentId,
    { $set: rest },
    { new: true }
  );
}
