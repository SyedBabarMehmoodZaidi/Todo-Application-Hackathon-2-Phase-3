// context-filter.js - Logic to restrict responses to Todo context

// Keywords and concepts related to Todo applications
const TODO_CONTEXT_KEYWORDS = [
  'todo', 'task', 'tasks', 'list', 'lists', 'item', 'items',
  'complete', 'completed', 'incomplete', 'done', 'undone',
  'add', 'create', 'delete', 'remove', 'edit', 'update',
  'priority', 'due date', 'deadline', 'schedule', 'organize',
  'productivity', 'manage', 'management', 'app', 'application',
  'feature', 'features', 'function', 'functionality',
  'work', 'project', 'projects', 'goal', 'goals'
];

// Keywords that indicate off-topic questions
const OFF_TOPIC_KEYWORDS = [
  'weather', 'joke', 'recipe', 'news', 'sports', 'movie', 'movies',
  'music', 'game', 'games', 'politics', 'opinion', 'personal'
];

/**
 * Determines if a response is relevant to Todo application context
 * @param {string} text - The text to analyze
 * @param {number} minKeywordCount - Minimum number of keywords required for relevance
 * @returns {Object} - Object with relevance status and confidence score
 */
export const isResponseRelevant = (text, minKeywordCount = 2) => {
  const lowerText = text.toLowerCase();
  let keywordCount = 0;

  // Count relevant keywords
  TODO_CONTEXT_KEYWORDS.forEach(keyword => {
    if (lowerText.includes(keyword)) {
      keywordCount++;
    }
  });

  // Check for off-topic keywords
  const hasOffTopicKeywords = OFF_TOPIC_KEYWORDS.some(keyword =>
    lowerText.includes(keyword.toLowerCase())
  );

  // Calculate confidence based on keyword density
  const totalWords = text.split(/\s+/).length;
  const keywordDensity = totalWords > 0 ? keywordCount / totalWords : 0;
  const confidenceScore = Math.min(1, keywordDensity * 5); // Scale up the density for better scoring

  return {
    isRelevant: keywordCount >= minKeywordCount && !hasOffTopicKeywords,
    confidenceScore: confidenceScore,
    keywordCount: keywordCount,
    hasOffTopicKeywords: hasOffTopicKeywords
  };
};

/**
 * Filters a response to ensure it's appropriate for the Todo context
 * @param {string} response - The raw response from the AI
 * @returns {Object} - Processed response with relevance information
 */
export const filterResponse = (response) => {
  const relevanceCheck = isResponseRelevant(response);

  // If the response is not relevant to Todo context, provide a polite decline
  if (!relevanceCheck.isRelevant) {
    return {
      originalResponse: response,
      processedContent: "I can only help with questions related to Todo application features and usage. Please ask something about managing tasks, organizing your work, or using the Todo app features.",
      isRelevant: false,
      confidenceScore: relevanceCheck.confidenceScore,
      filteredAt: new Date()
    };
  }

  return {
    originalResponse: response,
    processedContent: response,
    isRelevant: true,
    confidenceScore: relevanceCheck.confidenceScore,
    filteredAt: new Date()
  };
};

/**
 * Determines if a user question is on-topic for the Todo context
 * @param {string} question - The user's question
 * @returns {boolean} - True if the question is related to Todo context
 */
export const isQuestionOnTopic = (question) => {
  const lowerQuestion = question.toLowerCase();

  // Check for off-topic keywords first
  const hasOffTopicKeywords = OFF_TOPIC_KEYWORDS.some(keyword =>
    lowerQuestion.includes(keyword.toLowerCase())
  );

  if (hasOffTopicKeywords) {
    return false;
  }

  // Check for relevant keywords
  const hasRelevantKeywords = TODO_CONTEXT_KEYWORDS.some(keyword =>
    lowerQuestion.includes(keyword.toLowerCase())
  );

  return hasRelevantKeywords;
};