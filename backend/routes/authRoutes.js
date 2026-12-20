const express = require("express");
const { body } = require("express-validator");
const validateRequest = require("../middlewares/validateRequest");

const {
    registerUser,
    loginUser,
    getMe
} = require("../controllers/authController");

const protect = require("../middlewares/authMiddleware");

const router = express.Router();

// Registration
router.post(
    "/register",
    [
        body("name").trim().notEmpty().withMessage("Name is required"),
        body("email").isEmail().withMessage("Enter a valid email"),
        body("password")
            .isLength({ min: 6 })
            .withMessage("Password must be at least 6 characters")
    ],
    registerUser
);

// Login
router.post(
    "/login",
    [
        body("email").isEmail().withMessage("Enter a valid email"),
        body("password").notEmpty().withMessage("Password is required")
    ],
    loginUser
);

// Current user
router.get("/me", protect, getMe);

module.exports = router;