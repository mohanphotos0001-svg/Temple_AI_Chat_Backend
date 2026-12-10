const asyncHandler = require("../utils/asyncHandler");

const { getAIAnswer } = require("../services/aiService");

const {
  detectInputLanguage,
} = require("../services/languageService");

const sendMessage = asyncHandler(async (req, res) => {
  const { question } = req.body;

  // Validate question
  if (
    typeof question !== "string" ||
    !question.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Please enter your question.",
    });
  }

  const cleanQuestion = question.trim();

  // Limit question length
  if (cleanQuestion.length > 3000) {
    return res.status(400).json({
      success: false,
      message: "Question is too long.",
    });
  }

  // Detect input script
  const inputLanguage =
    detectInputLanguage(cleanQuestion);

  // Generate AI response
  const answer = await getAIAnswer(cleanQuestion);

  // Do not save the question or answer
  res.status(200).json({
    success: true,

    data: {
      question: cleanQuestion,
      answer,
      inputLanguage,
    },
  });
});

module.exports = {
  sendMessage,
};