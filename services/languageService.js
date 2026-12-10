const TAMIL_REGEX = /[\u0B80-\u0BFF]/;

const ENGLISH_REGEX = /[a-zA-Z]/;

function detectInputLanguage(text) {
  const hasTamil = TAMIL_REGEX.test(text);
  const hasEnglish = ENGLISH_REGEX.test(text);

  if (hasTamil && hasEnglish) {
    return "mixed";
  }

  if (hasTamil) {
    return "tamil";
  }

  if (hasEnglish) {
    return "latin-script";
  }

  return "unknown";
}

module.exports = {
  detectInputLanguage,
};