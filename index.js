const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;
const APP_NAME = "DevOps Learning App";

app.use(express.json());

// Root Route
app.get("/", (req, res) => {
  res.json({
    message: "Server is Healthy",
    app: APP_NAME,
    time: new Date(),
  });
});

// Health Check Route (used in Docker/Kubernetes)
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP",
    uptime: process.uptime(),
  });
});

// About
app.get("/about", (req, res) => {
  res.json({
    name: APP_NAME,
    version: "1.0.0",
    developer: "Nabeel",
  });
});

// Test API
app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "Ali", role: "admin" },
    { id: 2, name: "Umar", role: "user" },
    { id: 3, name: "Khalid", role: "manager" },
  ]);
});

// POST Example
app.post("/api/data", (req, res) => {
  const data = req.body;

  res.json({
    message: "Data received",
    data: data,
  });
});

// Error Route
app.get("/error", (req, res) => {
  res.status(500).json({
    error: "Internal Server Error (Test Route)",
  });
});

// Slow API (for testing load balancer / timeout)
app.get("/slow", async (req, res) => {
  await new Promise((resolve) => setTimeout(resolve, 5000));

  res.json({
    message: "This response was delayed by 5 seconds",
  });
});

app.listen(PORT, () => {
  console.log(`${APP_NAME} running on port ${PORT}`);
});
