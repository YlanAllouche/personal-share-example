function truncate(text) {
  // Return early if text is null or undefined
  if (!text) return text;

  // Remove content within brackets (square and round)
  const textWithoutBrackets = text.replace(/[\[\(\{].*?[\]\)\}]/g, "").trim();

  const MAX_LENGTH = 50;
  const TRUNCATION_MARKER = "...";

  // Return full text if it's shorter than max length
  if (textWithoutBrackets.length <= MAX_LENGTH) {
    return textWithoutBrackets;
  }

  // Truncate text and add ellipsis
  return textWithoutBrackets.substring(0, MAX_LENGTH) + TRUNCATION_MARKER;
}

module.exports = truncate;
