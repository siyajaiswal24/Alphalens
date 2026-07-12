const express = require("express");
const cors = require("cors");

const analysisRoutes = require("./routes/analysisRoutes");
const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");
require("./utils/db"); // initializes the SQLite schema on boot

const app = express();

// Vite's dev server auto-shifts to the next free port (5173, 5174, ...) if
// its default is busy, so pinning CORS to one exact FRONTEND_URL is fragile
// in local dev — any localhost/127.0.0.1 origin is allowed regardless of
// port. Set FRONTEND_URL explicitly to lock this down for a real deployment.
const corsOrigin = process.env.FRONTEND_URL || /^https?:\/\/(localhost|127\.0\.0\.1):\d+$/;
app.use(cors({ origin: corsOrigin }));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("AlphaLens Backend is running.");
});

app.get("/api/health", (req, res) => {
    res.json({ success: true, status: "ok", provider: process.env.LLM_PROVIDER || "openrouter" });
});

app.use("/api", analysisRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
