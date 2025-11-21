// kambaz-node-server-app/Kambaz/Assignments/dao.js
import * as db from "../Database/index.js";
import { v4 as uuidv4 } from "uuid";

export function findAssignmentsForCourse(courseId) {
  const { assignments } = db;
  return assignments.filter((assignment) => assignment.course === courseId);
}

export function findAssignmentById(assignmentId) {
  const { assignments } = db;
  return assignments.find((assignment) => assignment._id === assignmentId);
}

export function createAssignment(assignment) {
  const newAssignment = { ...assignment, _id: uuidv4() };
  db.assignments = [...db.assignments, newAssignment];
  return newAssignment;
}

export function deleteAssignment(assignmentId) {
  const { assignments } = db;
  db.assignments = assignments.filter(
    (assignment) => assignment._id !== assignmentId
  );
}

export function updateAssignment(assignmentId, assignmentUpdates) {
  const { assignments } = db;
  const assignment = assignments.find(
    (a) => a._id === assignmentId
  );
  if (!assignment) {
    return null;
  }
  Object.assign(assignment, assignmentUpdates);
  return assignment;
}
