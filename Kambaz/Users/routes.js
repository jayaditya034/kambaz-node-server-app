// kambaz-node-server-app/Kambaz/Users/routes.js
import * as dao from "./dao.js";
import * as courseDao from "../Courses/dao.js";
import * as enrollmentsDao from "../Enrollments/dao.js";

export default function UserRoutes(app) {
  const signup = async (req, res) => {
    // ✅ use async/await with MongoDB DAO
    const user = await dao.findUserByUsername(req.body.username);
    if (user) {
      res.status(400).json({ message: "Username already taken" });
      return;
    }
    const currentUser = await dao.createUser(req.body);
    req.session["currentUser"] = currentUser;
    res.json(currentUser);
  };

  console.log("✅ UserRoutes configured");

  const signin = async (req, res) => {
    // ✅ use async/await with MongoDB DAO
    const { username, password } = req.body;
    const currentUser = await dao.findUserByCredentials(username, password);
    if (currentUser) {
      req.session["currentUser"] = currentUser;
      res.json(currentUser);
    } else {
      res.status(401).json({ message: "Unable to login. Try again later." });
    }
  };

  const profile = (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    res.json(currentUser);
  };

  const signout = (req, res) => {
    req.session.destroy(() => {
      res.sendStatus(200);
    });
  };

  const updateUser = async (req, res) => {
    const userId = req.params.userId;
    const userUpdates = req.body;

    await dao.updateUser(userId, userUpdates);
    const currentUser = await dao.findUserById(userId);

    req.session["currentUser"] = currentUser;
    res.json(currentUser);
  };

  const findUserById = async (req, res) => {
    const user = await dao.findUserById(req.params.userId);
    res.json(user);
  };

  // Create a new user (admin +People button)
  const createUser = async (req, res) => {
    const user = await dao.createUser(req.body);
    res.json(user);
  };



  /**
   * GET /api/users/:userId/courses
   * - /api/users/current/courses uses the current session user
   * - Students: only their enrolled courses
   * - Faculty: ALL courses, with an `enrolled` flag
   */
  const findCoursesForEnrolledUser = async (req, res) => {
    let { userId } = req.params;

    let currentUser = req.session["currentUser"] || null;
    if (userId === "current") {
      if (!currentUser) {
        // not logged in -> no courses
        res.json([]);
        return;
      }
      userId = currentUser._id;
    } else if (!currentUser || currentUser._id !== userId) {
      // if they ask for a specific user ID, look it up from DB
      currentUser = await dao.findUserById(userId);
    }

    if (!currentUser) {
      res.json([]);
      return;
    }

    let courses;

    // Faculty/Admin -> all courses with `enrolled` flag
    if (currentUser.role === "FACULTY" || currentUser.role === "ADMIN") {
      courses = courseDao.findAllCoursesWithEnrollmentStatus(currentUser._id);
    } else {
      // Students -> only courses they are actually enrolled in
      courses = courseDao.findCoursesForEnrolledUser(currentUser._id);
    }

    res.json(courses);
  };

  /**
   * POST /api/users/current/courses
   * Create a new course and auto-enroll the current user as creator.
   */
  const createCourse = (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.status(401).json({ message: "Not signed in" });
      return;
    }
    const newCourse = courseDao.createCourse(req.body);
    enrollmentsDao.enrollUserInCourse(currentUser._id, newCourse._id);
    res.json(newCourse);
  };

  // Debug/helper: list all users (with optional filters)
  const findAllUsers = async (req, res) => {
    const { role, name } = req.query;

    if (role) {
      const users = await dao.findUsersByRole(role);
      res.json(users);
      return;
    }

    if (name) {
      const users = await dao.findUsersByPartialName(name);
      res.json(users);
      return;
    }

    const users = await dao.findAllUsers();
    res.json(users);
  };

    const deleteUser = async (req, res) => {
    const status = await dao.deleteUser(req.params.userId);
    res.json(status);
  };



  // route mappings
  app.post("/api/users/signup", signup);
  app.post("/api/users/signin", signin);
  app.post("/api/users/profile", profile);
  app.post("/api/users/signout", signout);
  app.put("/api/users/:userId", updateUser);
  app.delete("/api/users/:userId", deleteUser);          // ✅ NEW
  app.get("/api/users/:userId/courses", findCoursesForEnrolledUser);
  app.get("/api/users/:userId", findUserById);          // ✅ NEW
  app.post("/api/users/current/courses", createCourse);
    app.post("/api/users", createUser);          // ✅ NEW
  app.get("/api/users", findAllUsers); // ✅ use named handler
}

