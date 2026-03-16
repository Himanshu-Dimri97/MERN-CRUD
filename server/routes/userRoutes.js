import express from "express";
import { createUser, getUsers, getUserById, getUserByIdAndUpdate, deleteUserById } from "../controllers/userController.js";

const router = express.Router();

router.post("/user", createUser);
router.get("/users", getUsers);
router.get("/users/:id", getUserById);
router.put("/user/:id", getUserByIdAndUpdate);
router.delete("/user/:id", deleteUserById);
export default router;