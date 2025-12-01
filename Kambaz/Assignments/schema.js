// kambaz-node-server-app/Kambaz/Assignments/schema.js
import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
  {
    // no _id field here – let Mongoose create ObjectId
    title: { type: String, required: true },
    description: String,
    points: { type: Number, default: 100 },
    due: String,
    available: String,
    course: { type: String, required: true }, // e.g., "CS5610"
  },
  { collection: "assignments" }
);

export default assignmentSchema;
