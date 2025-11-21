// kambaz-node-server-app/Kambaz/Enrollments/dao.js
import { v4 as uuidv4 } from "uuid";
import * as db from "../Database/index.js";

// Enroll a user in a course (avoid duplicate enrollments)
export function enrollUserInCourse(userId, courseId) {
  const { enrollments } = db;
  const existing = enrollments.find(
    (e) => e.user === userId && e.course === courseId
  );
  if (!existing) {
    enrollments.push({
      _id: uuidv4(),
      user: userId,
      course: courseId,
    });
  }
}

// Unenroll by mutating the array IN PLACE (no reassignment)
export function unenrollUserFromCourse(userId, courseId) {
  const { enrollments } = db;
  const index = enrollments.findIndex(
    (e) => e.user === userId && e.course === courseId
  );
  if (index !== -1) {
    enrollments.splice(index, 1);
  }
}

export function findEnrollmentsForUser(userId) {
  const { enrollments } = db;
  return enrollments.filter((e) => e.user === userId);
}
