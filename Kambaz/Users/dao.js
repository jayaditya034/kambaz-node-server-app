// Kambaz/Users/dao.js
import model from "./model.js"; // Load the Mongoose User model
import { v4 as uuidv4 } from "uuid";

// Create a new user document in MongoDB
export const createUser = (user) => {
  // Make sure we don't pass an existing _id from the client
  const { _id, ...rest } = user;

  const newUser = {
    ...rest,
    _id: uuidv4(),          // ✅ required string _id for our schema
  };

  // Insert new user into the collection and return the created doc
  return model.create(newUser);
};

// CRUD functions using the Mongoose model

export const findAllUsers = () => model.find();

export const findUserById = (userId) => model.findById(userId);

export const findUserByUsername = (username) =>
  model.findOne({ username });

export const findUserByCredentials = (username, password) =>
  model.findOne({ username, password });

export const updateUser = (userId, user) =>
  model.updateOne({ _id: userId }, { $set: user });

export const deleteUser = (userId) =>
  model.deleteOne({ _id: userId });

/**
 * 6.2.6.3 – filter users by role
 */
export const findUsersByRole = (role) => model.find({ role });

/**
 * 6.2.6.3 – filter users by partial first/last name
 */
export const findUsersByPartialName = (partialName) => {
  const regex = new RegExp(partialName, "i"); // 'i' = case-insensitive
  return model.find({
    $or: [{ firstName: { $regex: regex } }, { lastName: { $regex: regex } }],
  });
};
