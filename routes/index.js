import { Router } from "express";
import adminRouters from "./admin.route.js";

const router = Router();

router.use('/admin',adminRouters);

export default router;