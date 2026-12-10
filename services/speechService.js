const openai = require("../config/openai");
const { toFile } = require("openai/uploads");

async function transcribeAudio(file) {
  const audioFile = await toFile(
    file.buffer,
    file.originalname || "devotee-question.webm",
    {
      type: file.mimetype,
    }
  );

  const transcription =
    await openai.audio.transcriptions.create({
      file: audioFile,

      model:
        process.env.TRANSCRIPTION_MODEL ||
        "gpt-transcribe",

      prompt:
        "Vadapalani Murugan Temple, Chennai. " +
        "Tamil and English speech. " +
        "Murugan, Vadapalani, temple, pooja, " +
        "darshan, festival, booking and devotees.",

      // Helps recognize temple-specific vocabulary.
      // Actual transcription language is detected by the model.
    });

  if (!transcription.text?.trim()) {
    throw new Error("No speech detected.");
  }

  return {
    transcript: transcription.text.trim(),
    languages: transcription.languages || [],
  };
}

module.exports = {
  transcribeAudio,
};