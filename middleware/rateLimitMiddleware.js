const rateLimit = require("express-rate-limit");

const chatLimiter = rateLimit({
  windowMs: 60 * 1000,

  limit: 20,

  standardHeaders: "draft-8",

  legacyHeaders: false,

  message: {
    success: false,
    message: "Too many questions. Please try again later.",
  },
});

const voiceLimiter = rateLimit({
  windowMs: 60 * 1000,

  limit: 5,

  standardHeaders: "draft-8",

  legacyHeaders: false,

  message: {
    success: false,
    message: "Too many voice requests. Please wait.",
  },
});

module.exports = {
  chatLimiter,
  voiceLimiter,
};