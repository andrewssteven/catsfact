const axios = require("axios");

const timeoutMs = parseInt(process.env.HTTP_CLIENT_TIMEOUT_MS || "5000", 10);

const http = axios.create({
  timeout: timeoutMs,
  headers: {
    Accept: "application/json",
    "User-Agent": "zero-stage-profile-api/1.0",
  },
});

module.exports = http;
