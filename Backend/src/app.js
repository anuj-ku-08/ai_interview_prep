const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();
// Required on Railway so Express recognizes HTTPS requests behind proxies
app.set("trust proxy", 1);

// Middleware
app.use(express.json());
app.use(cookieParser());

// Keep deployed origins explicit; FRONTEND_URL may contain comma-separated Vercel URLs.
const configuredFrontendOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

const allowedOrigins = [
  "http://localhost:5173",
  "https://ai-interview-prep-gamma-smoky.vercel.app",
  "https://ai-interview-prep-anuj-ku-08.vercel.app",
  ...configuredFrontendOrigins
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (Postman/mobile)
      if (!origin) return callback(null, true);

      const isAllowed = allowedOrigins.includes(origin);

      if (isAllowed) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

// Health Check / Root route
app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "API is running successfully!"
  });
});

// Application Routes
const authRouter = require("./routes/auth.routes");
const interviewRouter = require("./routes/interview.routes");

app.use("/api/auth", authRouter);
app.use("/api/interview", interviewRouter);

module.exports = app;