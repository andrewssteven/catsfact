const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

const meRouter = require("./routes/me");
const { getMe } = require("./controllers/meController");

const app = express();

// Security and middlewares
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("combined"));

// CORS
const corsOrigin = process.env.CORS_ORIGIN || "*";
app.use(cors({ origin: corsOrigin }));

// Basic rate limiting
const rpm = parseInt(process.env.RATE_LIMIT_RPM || "0", 10);
if (rpm > 0) {
  app.use(
    rateLimit({
      windowMs: 60 * 1000,
      max: rpm,
      standardHeaders: true,
      legacyHeaders: false,
    })
  );
}

// Health check
app.get("/health", (req, res) => {
  res.type("application/json").status(200).send({ status: "ok" });
});

// Serve profile JSON at root as well
app.get("/", getMe);

// Mount profile routes at root
app.use("/", meRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ status: "error", message: "Not Found" });
});

module.exports = app;
