import { Router } from "express";
import { registerUser, loginUser, getUsers, deleteUser } from "../controllers/userController";
import auth from "../middleware/auth";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/", auth, getUsers);
router.delete("/:id", auth, deleteUser);

export default router;
