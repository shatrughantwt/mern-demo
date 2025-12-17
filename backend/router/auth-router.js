import express from "express";
import authController from "../controller/auth-controller.js";
import { signupSchema, loginSchema } from "../validator/auth-validate.js";
import validate from "../middlewares/validate-middleware.js";

const router = express.Router();

router.get("/", authController.home);

router.post("/register", validate(signupSchema), authController.register);
router.post("/login", validate(loginSchema), authController.login);

export default router;
