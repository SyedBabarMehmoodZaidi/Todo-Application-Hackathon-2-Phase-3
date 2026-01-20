// context-filter.test.js - Unit tests for context filtering logic
import { isResponseRelevant, filterResponse, isQuestionOnTopic } from './context-filter';

describe('Context Filter', () => {
  describe('isResponseRelevant', () => {
    test('should return true for responses with sufficient Todo keywords', () => {
      const response = "You can add a new task by clicking the plus button in the Todo app.";
      const result = isResponseRelevant(response);

      expect(result.isRelevant).toBe(true);
      expect(result.keywordCount).toBeGreaterThan(0);
    });

    test('should return false for responses without Todo keywords', () => {
      const response = "The weather today is sunny with a chance of rain.";
      const result = isResponseRelevant(response);

      expect(result.isRelevant).toBe(false);
    });

    test('should return false for responses with off-topic keywords', () => {
      const response = "Here's a fun joke about programming languages.";
      const result = isResponseRelevant(response);

      expect(result.isRelevant).toBe(false);
      expect(result.hasOffTopicKeywords).toBe(true);
    });
  });

  describe('filterResponse', () => {
    test('should return original response if relevant', () => {
      const response = "To complete a task in the Todo app, click the checkbox next to it.";
      const result = filterResponse(response);

      expect(result.originalResponse).toBe(response);
      expect(result.processedContent).toBe(response);
      expect(result.isRelevant).toBe(true);
    });

    test('should return filtered content if not relevant', () => {
      const response = "I can tell you a joke about cats.";
      const result = filterResponse(response);

      expect(result.originalResponse).toBe(response);
      expect(result.processedContent).toContain("I can only help with questions related to Todo application");
      expect(result.isRelevant).toBe(false);
    });
  });

  describe('isQuestionOnTopic', () => {
    test('should return true for Todo-related questions', () => {
      const question = "How do I create a new task?";
      const result = isQuestionOnTopic(question);

      expect(result).toBe(true);
    });

    test('should return false for off-topic questions', () => {
      const question = "Tell me a joke";
      const result = isQuestionOnTopic(question);

      expect(result).toBe(false);
    });
  });
});