// Kambaz/Users/schema.js
import mongoose from "mongoose"; // Load the mongoose library

// Define the schema for the "users" collection
const userSchema = new mongoose.Schema(
  {
    _id: String, // primary key is _id of type String
    username: { type: String, required: true, unique: true }, // required + unique
    password: { type: String, required: true }, // required
    firstName: String,
    email: String,
    lastName: String,
    dob: Date,
    role: {
      type: String,
      enum: ["STUDENT", "FACULTY", "ADMIN", "USER"],
      default: "USER",
    },
    loginId: String,
    section: String,
    lastActivity: Date,
    totalActivity: String,
  },
  {
    collection: "users", // store data in "users" collection
  }
);

export default userSchema;
