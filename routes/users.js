import { Router } from "express";
import { getUsers, createUsers, updateUsers } from "../controllers/users.js";

// a router holds all the routes for users
const router = Router();

// "/" here means "/users" because app.js puts this file at /users

router.get("/", getUsers); // GET /users → get all users

router.post("/", createUsers); // POST /users → create user(s)

router.put("/:id", updateUsers); // PUT /users/6 → update the user with id 6

export default router;
