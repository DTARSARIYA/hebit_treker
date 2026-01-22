const express = require("express");

const authRoutes = require("./routes/auth");
const habitRoutes = require("./routes/habits");

const app = express();

/* Middleware to read JSON body */
app.use(express.json());

/* Routes */
app.use("/auth", authRoutes);
app.use("/habits", habitRoutes);

/* Test route (optional) */
app.get("/", (req, res) => {
  res.send("Habit Tracker API Running");
});

/* Server start */
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
