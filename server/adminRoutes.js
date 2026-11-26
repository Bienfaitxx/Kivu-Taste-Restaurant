
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const Admin = require("./models/Admin");

const router = express.Router();

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// AUTHENTICATE ADMIN
async function authenticateAdmin(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        success: false,
        message: "Server authentication is not configured",
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const admin = await Admin.findById(decoded.id);

    if (!admin || !admin.isActive) {
      return res.status(401).json({
        success: false,
        message: "Account is unavailable",
      });
    }

    req.admin = admin;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
}

// SUPER ADMIN PERMISSION
function requireSuperAdmin(req, res, next) {
  if (!req.admin || req.admin.role !== "superadmin") {
    return res.status(403).json({
      success: false,
      message: "Super Administrator permission required",
    });
  }

  next();
}

// ADMIN LOGIN - EMAIL ONLY
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!emailPattern.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid email address",
      });
    }

    const admin = await Admin.findOne({
      email: normalizedEmail,
    }).select("+password");

    if (!admin || !admin.isActive || !admin.password) {
      return res.status(401).json({
        success: false,
        message: "Incorrect email or password",
      });
    }

    const passwordMatches = await bcrypt.compare(
      password,
      admin.password
    );

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Incorrect email or password",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing");
    }

    const token = jwt.sign(
      { id: admin._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        profileImage: admin.profileImage,
      },
    });
  } catch (error) {
    console.error("Admin login error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
});

// VIEW ADMINISTRATORS
router.get(
  "/",
  authenticateAdmin,
  requireSuperAdmin,
  async (req, res) => {
    try {
      const admins = await Admin.find().select("-password");

      return res.json({
        success: true,
        admins,
      });
    } catch (error) {
      console.error("Load admins error:", error.message);

      return res.status(500).json({
        success: false,
        message: "Could not load administrators",
      });
    }
  }
);

// ADD ADMINISTRATOR
router.post(
  "/",
  authenticateAdmin,
  requireSuperAdmin,
  async (req, res) => {
    try {
      const { name, email, password } = req.body || {};

      if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string" ||
        !name.trim() ||
        !email.trim() ||
        password.length < 12
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Enter a name, valid email and password of at least 12 characters",
        });
      }

      const normalizedEmail = email.trim().toLowerCase();

      if (!emailPattern.test(normalizedEmail)) {
        return res.status(400).json({
          success: false,
          message: "Enter a valid email address",
        });
      }

      const existingAdmin = await Admin.findOne({
        email: normalizedEmail,
      });

      if (existingAdmin) {
        return res.status(409).json({
          success: false,
          message: "This email already has an account",
        });
      }

      const hashedPassword = await bcrypt.hash(password, 12);

      const newAdmin = await Admin.create({
        name: name.trim(),
        email: normalizedEmail,
        username: normalizedEmail,
        password: hashedPassword,
        role: "admin",
        isActive: true,
      });

      return res.status(201).json({
        success: true,
        message: "Administrator created successfully",
        admin: {
          id: newAdmin._id,
          name: newAdmin.name,
          email: newAdmin.email,
          role: newAdmin.role,
          isActive: newAdmin.isActive,
        },
      });
    } catch (error) {
      console.error("Add admin error:", error.message);

      return res.status(500).json({
        success: false,
        message: "Could not create administrator",
      });
    }
  }
);

// ACTIVATE OR DEACTIVATE ADMIN
router.patch(
  "/:id/status",
  authenticateAdmin,
  requireSuperAdmin,
  async (req, res) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid administrator ID",
        });
      }

      if (typeof req.body.isActive !== "boolean") {
        return res.status(400).json({
          success: false,
          message: "isActive must be true or false",
        });
      }

      const admin = await Admin.findById(req.params.id);

      if (!admin || admin.role === "superadmin") {
        return res.status(404).json({
          success: false,
          message: "Administrator not found",
        });
      }

      admin.isActive = req.body.isActive;
      await admin.save();

      return res.json({
        success: true,
        message: "Administrator status updated",
      });
    } catch (error) {
      console.error("Update admin error:", error.message);

      return res.status(500).json({
        success: false,
        message: "Could not update administrator",
      });
    }
  }
);

// DELETE ADMIN
router.delete(
  "/:id",
  authenticateAdmin,
  requireSuperAdmin,
  async (req, res) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid administrator ID",
        });
      }

      const admin = await Admin.findById(req.params.id);

      if (!admin || admin.role === "superadmin") {
        return res.status(404).json({
          success: false,
          message: "Administrator not found",
        });
      }

      await Admin.findByIdAndDelete(req.params.id);

      return res.json({
        success: true,
        message: "Administrator deleted successfully",
      });
    } catch (error) {
      console.error("Delete admin error:", error.message);

      return res.status(500).json({
        success: false,
        message: "Could not delete administrator",
      });
    }
  }
);

// INITIALIZE OR RESET SUPER ADMIN
router.initializeSuperAdmin = async function () {
  const {
    SUPER_ADMIN_NAME,
    SUPER_ADMIN_EMAIL,
    SUPER_ADMIN_PASSWORD,
    JWT_SECRET,
    RESET_SUPER_ADMIN,
  } = process.env;

  if (
    !SUPER_ADMIN_NAME ||
    !SUPER_ADMIN_EMAIL ||
    !SUPER_ADMIN_PASSWORD ||
    !JWT_SECRET
  ) {
    throw new Error(
      "Super Administrator settings are missing from .env"
    );
  }

  if (SUPER_ADMIN_PASSWORD.length < 12) {
    throw new Error(
      "Super Administrator password must have at least 12 characters"
    );
  }

  const normalizedEmail = SUPER_ADMIN_EMAIL.trim().toLowerCase();

  if (!emailPattern.test(normalizedEmail)) {
    throw new Error("Invalid Super Administrator email");
  }

  let superAdmin = await Admin.findOne({
    role: "superadmin",
  });

  const emailOwner = await Admin.findOne({
    email: normalizedEmail,
  });

  if (
    emailOwner &&
    superAdmin &&
    emailOwner._id.toString() !== superAdmin._id.toString()
  ) {
    throw new Error(
      "Super Administrator email belongs to another account"
    );
  }

  if (RESET_SUPER_ADMIN === "true" && superAdmin) {
    superAdmin.name = SUPER_ADMIN_NAME.trim();
    superAdmin.email = normalizedEmail;
    superAdmin.password = await bcrypt.hash(
      SUPER_ADMIN_PASSWORD,
      12
    );
    superAdmin.username = normalizedEmail;
    superAdmin.isActive = true;

    await superAdmin.save();

    console.log("Super Administrator credentials updated.");
    return;
  }

  if (superAdmin) {
    console.log("Super Administrator already exists.");
    return;
  }

  if (emailOwner) {
    throw new Error(
      "Super Administrator email is already used by another account"
    );
  }

  const hashedPassword = await bcrypt.hash(
    SUPER_ADMIN_PASSWORD,
    12
  );

  await Admin.create({
    name: SUPER_ADMIN_NAME.trim(),
    username: normalizedEmail,
    email: normalizedEmail,
    password: hashedPassword,
    role: "superadmin",
    isActive: true,
    profileImage: "/images/bienfait.png",
  });

  console.log("Super Administrator created successfully.");
};

module.exports = router;
