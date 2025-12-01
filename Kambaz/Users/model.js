// Kambaz/Users/model.js
import mongoose from "mongoose";   // Load mongoose library
import schema from "./schema.js";   // Load users schema

// Create a mongoose model from the schema
const model = mongoose.model("UserModel", schema);

// Export so it can be used elsewhere
export default model;
