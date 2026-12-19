
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Business AI Backend is running!");
});

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "business-ai-backend",
    message: "Server is working successfully!"
  });
});

// Test API route
app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "Your API is working perfectly!"
  });
});

// Start server
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("Business AI Backend Started!");
  console.log(`Server: http://localhost:${PORT}`);
  console.log(`Health: http://localhost:${PORT}/health`);
  console.log("--------------------------------");
});
