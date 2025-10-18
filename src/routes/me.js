const express = require("express");
const { getMe } = require("../controllers/meController");

const router = express.Router();

// GET /me - Returns user profile with dynamic cat fact
router.get("/me", getMe);

module.exports = router;
