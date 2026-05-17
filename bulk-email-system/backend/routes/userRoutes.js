const express = require("express");
const router = express.Router();
const User = require("../models/User");

// ADD USER (committee/admin action)
router.post("/add-user", async (req, res) => {
  try {
    const user = await User.create({
      name: req.body.name,
      email: req.body.email,
      role: req.body.role,
      department: req.body.department,
    });

    res.json({
      success: true,
      user,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
});

module.exports = router;
