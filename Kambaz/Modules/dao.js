// kambaz-node-server-app/Kambaz/Modules/dao.js
import * as db from "../Database/index.js";
import { v4 as uuidv4 } from "uuid";

// create a module in the "Database"
export function createModule(module) {
  const newModule = { ...module, _id: uuidv4() };
  db.modules = [...db.modules, newModule];
  return newModule;
}

// ✅ update a module by id
export function updateModule(moduleId, moduleUpdates) {
  const { modules } = db;
  const module = modules.find((m) => m._id === moduleId);
  if (!module) return null;
  Object.assign(module, moduleUpdates);
  return module;
}

// delete a module by id
export function deleteModule(moduleId) {
  const { modules } = db;
  db.modules = modules.filter((module) => module._id !== moduleId);
}

export function findModulesForCourse(courseId) {
  const { modules } = db;
  return modules.filter((module) => module.course === courseId);
}
