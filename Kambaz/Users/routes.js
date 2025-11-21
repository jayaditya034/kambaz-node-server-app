// kambaz-node-server-app/Kambaz/Users/routes.js
import * as dao from "./dao.js";
import * as courseDao from "../Courses/dao.js";
import * as enrollmentsDao from "../Enrollments/dao.js";

export default function UserRoutes(app) {
  const signup = (req, res) => {
    const user = dao.findUserByUsername(req.body.username);
    if (user) {
      res.status(400).json({ message: "Username already taken" });
      return;
    }
    const currentUser = dao.createUser(req.body);
    req.session["currentUser"] = currentUser;
    res.json(currentUser);
  };

  console.log("✅ UserRoutes configured");

  const signin = (req, res) => {
    const { username, password } = req.body;
    const currentUser = dao.findUserByCredentials(username, password);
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

  const updateUser = (req, res) => {
    const userId = req.params.userId;
    const userUpdates = req.body;
    dao.updateUser(userId, userUpdates);
    const currentUser = dao.findUserById(userId);
    req.session["currentUser"] = currentUser;
    res.json(currentUser);
  };

  /**
   * GET /api/users/:userId/courses
   * - /api/users/current/courses uses the current session user
   * - Students: only their enrolled courses
   * - Faculty: ALL courses, with an `enrolled` flag
   */
  const findCoursesForEnrolledUser = (req, res) => {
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
      // if they ask for a specific user ID, look it up
      currentUser = dao.findUserById(userId);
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

  // Debug helper: list all users
  app.get("/api/users", (req, res) => {
    const users = dao.findAllUsers ? dao.findAllUsers() : dao.users;
    res.json(users);
  });

  // route mappings
  app.post("/api/users/signup", signup);
  app.post("/api/users/signin", signin);
  app.post("/api/users/profile", profile);
  app.post("/api/users/signout", signout);
  app.put("/api/users/:userId", updateUser);
  app.get("/api/users/:userId/courses", findCoursesForEnrolledUser);
  app.post("/api/users/current/courses", createCourse);
}
