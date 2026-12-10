const asyncHandler = require("../utils/asyncHandler");

const {
  transcribeAudio,
} = require("../services/speechService");

const transcribeVoice = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "Please provide an audio recording.",
    });
  }

  const result = await transcribeAudio(req.file);

  // Return transcript only.
  // Frontend sends it to /api/chat.
  // Nothing is saved in the backend.

  res.status(200).json({
    success: true,

    data: {
      transcript: result.transcript,
      languages: result.languages,
    },
  });
});

module.exports = {
  transcribeVoice,
};