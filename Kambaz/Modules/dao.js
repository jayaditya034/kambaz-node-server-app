// kambaz-node-server-app/Kambaz/Modules/dao.js
import * as db from "../Database/index.js";
import { v4 as uuidv4 } from "uuid";
import model from "../Courses/model.js";

// Create a new module embedded inside a course in MongoDB
export async function createModule(courseId, module) {
  const newModule = { ...module, _id: uuidv4() };
  await model.updateOne(
    { _id: courseId },
    { $push: { modules: newModule } }
  );
  return newModule;
}


// Update a module embedded inside a course in MongoDB
export async function updateModule(courseId, moduleId, moduleUpdates) {
  const course = await model.findById(courseId);
  if (!course) {
    return null;
  }

  // Find the embedded module in the course document
  const module = (course.modules || []).find((m) => m._id === moduleId);
  if (!module) {
    return null;
  }

  Object.assign(module, moduleUpdates);
  await course.save();
  return module;
}


// Delete a module embedded inside a course in MongoDB
export async function deleteModule(courseId, moduleId) {
  const status = await model.updateOne(
    { _id: courseId },
    { $pull: { modules: { _id: moduleId } } }
  );
  return status;
}


// 🔹 NEW: get modules for a course from MongoDB (embedded in course document)
export async function findModulesForCourse(courseId) {
  const course = await model.findById(courseId);
  if (!course) {
    return [];
  }
  // modules are embedded in the course document
  return course.modules || [];
}
