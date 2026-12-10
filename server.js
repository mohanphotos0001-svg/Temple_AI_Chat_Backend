require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const chatRoutes = require("./routes/chatRoutes");
const voiceRoutes = require("./routes/voiceRoutes");

const {
  chatLimiter,
  voiceLimiter,
} = require("./middleware/rateLimitMiddleware");

const errorMiddleware = require("./middleware/errorMiddleware");

const notFoundMiddleware = require("./middleware/notFoundMiddleware");

const app = express();

// Security headers
app.use(helmet());

// CORS configuration
const allowedOrigins = (
  process.env.FRONTEND_URL || "http://localhost:5173"
)
  .split(",")
  .map((origin) => origin.trim());

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  })
);

// Request body parsing
app.use(express.json({
  limit: "20kb",
}));

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Vadapalani Murugan Temple AI Backend Running",
    timestamp: new Date().toISOString(),
  });
});

// Chat API
app.use(
  "/api/chat",
  chatLimiter,
  chatRoutes
);

// Voice API
app.use(
  "/api/voice",
  voiceLimiter,
  voiceRoutes
);

// Unknown endpoint
app.use(notFoundMiddleware);

// Centralized error handling
app.use(errorMiddleware);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("-----------------------------------");
  console.log("Vadapalani Murugan Temple AI");
  console.log(`Backend running on port ${PORT}`);
  console.log("Database: Not required");
  console.log("Chat history: Disabled");
  console.log("-----------------------------------");
});