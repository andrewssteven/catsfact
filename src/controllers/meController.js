const http = require("../utils/httpClient");
const { nowUtcIso } = require("../utils/time");

// Load profile from env; default placeholders help local dev but should be set in .env
const USER_EMAIL = process.env.USER_EMAIL || "your.email@example.com";
const USER_NAME = process.env.USER_NAME || "Your Full Name";
const USER_STACK = process.env.USER_STACK || "Node.js/Express";

/**
 * Controller for GET /me endpoint
 * Returns user profile with a dynamic cat fact
 */
const getMe = async (req, res) => {
  let catFact = null;
  let upstreamError = null;

  try {
    const response = await http.get("https://catfact.ninja/fact");
    if (response && response.data && typeof response.data.fact === "string") {
      catFact = response.data.fact;
    } else {
      upstreamError = "Unexpected response shape from Cat Facts API";
    }
  } catch (err) {
    upstreamError = err.message || "Failed to fetch cat fact";
  }

  const payload = {
    status: "success",
    user: {
      email: USER_EMAIL,
      name: USER_NAME,
      stack: USER_STACK,
    },
    timestamp: nowUtcIso(),
    fact:
      catFact ||
      "Could not fetch a cat fact at this time. Please try again later.",
  };

  // Always return 200 as per core requirement; but include header for json
  res.status(200).type("application/json").send(payload);
};

module.exports = { getMe };
