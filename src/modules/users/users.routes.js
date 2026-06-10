import { Router } from "express";
import {
  signup,
  login,
  updateUser,
  deleteUser,
  getUser,
} from "./users.controller.js";

const router = Router();

router.post("/signup", signup);   // 1
router.post("/login", login);     // 2
router.patch("/", updateUser);    // 3
router.delete("/", deleteUser);   // 4
router.get("/", getUser);         // 5

export default router;
