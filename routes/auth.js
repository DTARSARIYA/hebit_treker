const express = require("express");
const router = express.Router();

router.post("/signup", (req, res) => {
  res.json({ message: "signup ok" });
});

router.post("/login", (req, res) => {
  res.json({ message: "login ok" });
});

module.exports = router;   // 🔥 THIS LINE IS MUST


