// index.js  (server)
import "dotenv/config";
import express from "express";
import cors from "cors";
import session from "express-session";
import mongoose from "mongoose"; // Load the mongoose library

import Hello from "./Hello.js";
import Lab5 from "./Lab5/index.js";
import UserRoutes from "./Kambaz/Users/routes.js";
import CourseRoutes from "./Kambaz/Courses/routes.js";
import EnrollmentRoutes from "./Kambaz/Enrollments/route.js";
import ModuleRoutes from "./Kambaz/Modules/routes.js";
import AssignmentRoutes from "./Kambaz/Assignments/routes.js";

// ✅ Use connection string from .env (fallback to local MongoDB)
const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING ||
  "mongodb://127.0.0.1:27017/kambaz";

// ✅ Connect to MongoDB
mongoose
  .connect(CONNECTION_STRING)
  .then(() => {
    console.log("Connected to MongoDB:", CONNECTION_STRING);
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

const app = express();

// ---------- CORS CONFIG ----------
const allowedOrigins = [
  // env value for prod (set this to your Vercel URL on Render)
  process.env.CLIENT_URL || "http://localhost:3000",
  // extra local dev port
  "http://localhost:3001",
  // explicit Vercel URL (in case CLIENT_URL is not set)
  "https://kambaz-next-js-yaso-git-a6-jays-projects-b2ff6166.vercel.app",
  "https://kambaz-next-js-git-a6-jays-projects-b2ff6166.vercel.app",
];

app.use(
  cors({
    origin(origin, callback) {
      // allow server-to-server / tools with no origin
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.log("❌ CORS blocked origin:", origin);
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true, // allow cookies
  })
);

// ---------- SESSION CONFIG ----------
app.set("trust proxy", 1); // needed for Render / proxies

const sessionOptions = {
  secret: process.env.SESSION_SECRET || "kambaz",
  resave: false,
  saveUninitialized: false,
};

if (process.env.SERVER_ENV !== "development") {
  // Production / Render: secure, cross-site cookie
  sessionOptions.cookie = {
    sameSite: "none",
    secure: true,
    // NOTE: no "domain" here; default (current host) is correct
  };
}

app.use(session(sessionOptions));
app.use(express.json());

// ---------- ROUTES ----------
Hello(app);
Lab5(app);
UserRoutes(app);
CourseRoutes(app);
EnrollmentRoutes(app);
ModuleRoutes(app);
AssignmentRoutes(app);

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
