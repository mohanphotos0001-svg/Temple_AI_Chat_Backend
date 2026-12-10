const express = require("express");
const multer = require("multer");

const {
  transcribeVoice,
} = require("../controllers/voiceController");

const router = express.Router();

const MAX_AUDIO_SIZE =
  Number(process.env.MAX_AUDIO_SIZE_MB || 20) *
  1024 *
  1024;

const allowedMimeTypes = [
  "audio/webm",
  "audio/ogg",
  "audio/wav",
  "audio/x-wav",
  "audio/mp4",
  "audio/mpeg",
  "audio/mp3",
  "audio/flac",
  "audio/mpga",
];

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: MAX_AUDIO_SIZE,
    files: 1,
  },

  fileFilter: (req, file, callback) => {
    const mimeType = file.mimetype
      .toLowerCase()
      .split(";")[0];

    if (!allowedMimeTypes.includes(mimeType)) {
      return callback(
        new Error("Unsupported audio format.")
      );
    }

    callback(null, true);
  },
});

router.post(
  "/transcribe",
  upload.single("audio"),
  transcribeVoice
);

module.exports = router;