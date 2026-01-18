import { Router } from "express";
import LoginController from "./app/controllers/LoginController.js";

const router = Router()

router.get('/login', LoginController.acharLogin)

export default router;