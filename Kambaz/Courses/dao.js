// kambaz-node-server-app/Kambaz/Courses/dao.js
import { v4 as uuidv4 } from "uuid";
import * as db from "../Database/index.js";
import model from "./model.js";

// All courses, no filtering
export function findAllCourses() {
  // Only send the fields needed by the Dashboard
  return model.find({}, { name: 1, description: 1 });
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
export async function findCoursesForEnrolledUser(userId) {
  // enrollments still come from the in-memory Database for now
  const { enrollments } = db;

  // courses themselves now come from MongoDB (only name + description)
  const courses = await model.find({}, { name: 1, description: 1 });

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
export async function createCourse(course) {
  const newCourse = { ...course, _id: uuidv4() };
  return model.create(newCourse);
}


export async function deleteCourse(courseId) {
  return model.deleteOne({ _id: courseId });
}




export async function updateCourse(courseId, courseUpdates) {
  return model.updateOne(
    { _id: courseId },
    { $set: courseUpdates }
  );
}

