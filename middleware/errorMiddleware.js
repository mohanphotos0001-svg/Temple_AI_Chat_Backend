const multer = require("multer");

const errorMiddleware = (error, req, res, next) => {
  console.error("API error:", error.message);

  if (error instanceof multer.MulterError) {
    return res.status(400).json({
      success: false,
      message:
        error.code === "LIMIT_FILE_SIZE"
          ? "Audio file exceeds the maximum size."
          : "Invalid audio upload.",
    });
  }

  if (error.message === "Unsupported audio format.") {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    success: false,

    message:
      statusCode >= 500
        ? "Something went wrong. Please try again."
        : error.message,
  });
};

module.exports = errorMiddleware;