import { Router } from "express";
import { createEmployee, deleteEmployee, getEmployees, loginUser, signupAdmin } from "../controller/admin.controller.js";
import { auth } from "../middleware/auth.js";

const adminRouter = Router();

adminRouter.post("/register", signupAdmin);
adminRouter.post("/login", loginUser);
adminRouter.get("/getemployees",auth,getEmployees)
adminRouter.post("/createemployee",auth,createEmployee);
adminRouter.delete("/deleteemployee/:id",auth,deleteEmployee);

export default adminRouter;