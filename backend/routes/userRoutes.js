import { Router } from "express";
import { authenticateToken } from "../middleware/authentication.js";
import { loginUser, registerUser, updateUser } from "../controllers/userController.js";

const router = Router();

router.post("/signup", registerUser);
router.post("/register", registerUser);
router.post("/login", loginUser);
router.patch("/account", authenticateToken, updateUser);

export default router;
