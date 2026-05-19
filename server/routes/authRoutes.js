const express = require("express");
const { login, me, register } = require("../controllers/authController");
const { protect } = require("../middleware/auth");
const {
  loginSchema,
  registerSchema,
  validateBody
} = require("../utils/validators");

const router = express.Router();

router.post("/register", validateBody(registerSchema), register);
router.post("/login", validateBody(loginSchema), login);
router.get("/me", protect, me);

module.exports = router;
