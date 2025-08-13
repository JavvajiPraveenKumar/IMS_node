const express = require("express");
const router = express.Router();
const {loginUser,get} = require("../controller/authController");

// POST /api/auth/login
router.post("/login",loginUser);
router.get("/user",get)

module.exports = router;
