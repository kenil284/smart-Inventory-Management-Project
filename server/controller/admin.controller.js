import Admin from "../models/admin.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Employee from "../models/employee.model.js";

const ADMIN_SECRET_CODE = "owner123";
const JWT_SECRET = "mysupersecret";



export async function signupAdmin(req, res) {
  try {
    const { name, email, password, secretCode } = req.body;

    if (secretCode !== ADMIN_SECRET_CODE) {
      return res.status(403).json({
        success: false,
        message: "Invalid secret code"
      });
    }

    const existing = await Admin.findOne({ email });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Admin already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await Admin.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      success: true,
      message: "Admin created",
      data: admin
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


async function generateEmployeeId() {
  let employeeId;
  let exists = true;

  while (exists) {
    employeeId = "EMP" + Math.floor(100 + Math.random() * 900); // EMP100–EMP999

    const emp = await Employee.findOne({ employeeId });

    if (!emp) {
      exists = false; // unique found
    }
  }

  return employeeId;
}

export async function createEmployee(req, res) {
  try {
    // ROLE CHECK HERE
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can create employees"
      });
    }

    const { name, password } = req.body;

    const employeeId = await generateEmployeeId();
    const hashedPassword = await bcrypt.hash(password, 10);

    const emp = await Employee.create({
      employeeId,
      name,
      password: hashedPassword
    });

    res.json({
      success: true,
      message: "Employee created",
      data: {
        id: emp._id,
        employeeId: emp.employeeId,
        name: emp.name
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


export async function loginUser(req, res) {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.json({
        success: false,
        message: "All fields are required"
      });
    }

    let user;
    let role;

    if (identifier.includes("@")) {
      // ADMIN
      user = await Admin.findOne({ email: identifier });
      role = "admin";
    } else {
      // EMPLOYEE
      user = await Employee.findOne({ employeeId: identifier });
      role = "employee";
    }

    if (!user) {
      return res.json({
        success: false,
        message: "User not found"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.json({
        success: false,
        message: "Invalid credentials"
      });
    }

    const token = jwt.sign(
      { id: user._id, role },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      success: true,
      message: "Login successful",
      token,
      role
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}

export async function getEmployees(req, res) {
  try {
    //  ROLE CHECK HERE
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can view employees"
      });
    }

    const employees = await Employee.find({}, { password: 0 });

    res.json({
      success: true,
      message: "Employees retrieved",
      data: employees
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function deleteEmployee(req, res) {
  try {
    const { id } = req.params;

    //  Only admin allowed
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can delete employee"
      });
    }

    const employee = await Employee.findByIdAndDelete(id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Employee deleted successfully"
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
}