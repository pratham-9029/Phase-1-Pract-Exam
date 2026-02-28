import { Router } from "express";
import adminControllers from "../controller/admin.controller.js";
import imageUploads from "../middleware/imageUploads.js";

const adminRouters = Router();

adminRouters.get('/', adminControllers.adminDashboard);

adminRouters.get('/add-user', adminControllers.addUserPage);
adminRouters.post('/add-user',imageUploads, adminControllers.addUser);

adminRouters.get('/view-user', adminControllers.viewUserPage);

export default adminRouters;

