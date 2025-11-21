// kambaz-node-server-app/Kambaz/Courses/dao.js
import { v4 as uuidv4 } from "uuid";
import * as db from "../Database/index.js";

// All courses, no filtering
export function findAllCourses() {
  return db.courses;
}

/**
 * Return ALL courses, but mark whether the given user is enrolled in each one.
 *   {
 *     ...course,
 *     enrolled: boolean
 *   }
 */
export function findAllCoursesWithEnrollmentStatus(userId) {
  const { courses, enrollments } = db;
  return courses.map((course) => ({
    ...course,
    enrolled: enrollments.some(
      (e) => e.user === userId && e.course === course._id
    ),
  }));
}

/**
 * Return ONLY the courses where the user is enrolled.
 */
export function findCoursesForEnrolledUser(userId) {
  const { courses, enrollments } = db;
  const enrolledCourses = courses.filter((course) =>
    enrollments.some(
      (enrollment) =>
        enrollment.user === userId && enrollment.course === course._id
    )
  );
  return enrolledCourses;
}

/**
 * Create a new course and append it to the database.
 */
export function createCourse(course) {
  const newCourse = { ...course, _id: uuidv4() };
  db.courses = [...db.courses, newCourse];
  return newCourse;
}

/**
 * Delete a course AND all enrollments associated with it.
 */
export function deleteCourse(courseId) {
  const { courses, enrollments } = db;

  db.courses = courses.filter((course) => course._id !== courseId);
  db.enrollments = enrollments.filter(
    (enrollment) => enrollment.course !== courseId
  );

  // Simple status object
  return { status: "ok" };
}

/**
 * Update an existing course.
 */
export function updateCourse(courseId, courseUpdates) {
  const { courses } = db;
  const course = courses.find((c) => c._id === courseId);
  if (!course) {
    return null;
  }
  Object.assign(course, courseUpdates);
  return course;
}
