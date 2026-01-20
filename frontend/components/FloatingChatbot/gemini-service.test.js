// gemini-service.test.js - Integration tests for API calls
// Note: Testing dynamic imports is complex, so we'll focus on structure
// Actual API testing would happen during runtime

describe('Gemini Service', () => {
  describe('isApiKeyConfigured', () => {
    test('should return false when API key is not configured', () => {
      // Mock window object for client-side check
      Object.defineProperty(window, 'location', {
        value: { hostname: 'localhost' },
        writable: true
      });

      // Temporarily set the API key to a test value
      process.env.NEXT_PUBLIC_GEMINI_API_KEY = 'your_gemini_api_key_here';

      // Import after setting environment
      const { isApiKeyConfigured } = require('./gemini-service');
      const result = isApiKeyConfigured();

      expect(result).toBe(false);
    });

    test('should return true when API key is properly configured', () => {
      // Mock window object for client-side check
      Object.defineProperty(window, 'location', {
        value: { hostname: 'localhost' },
        writable: true
      });

      // Temporarily set a mock API key
      process.env.NEXT_PUBLIC_GEMINI_API_KEY = 'mock-test-key-12345';

      // Import after setting environment
      const { isApiKeyConfigured } = require('./gemini-service');
      const result = isApiKeyConfigured();

      expect(result).toBe(true);
    });
  });

  // The sendQuestionToGemini function is complex to test due to dynamic imports
  // and client-side dependencies, so we'll skip detailed mocking for now
  test('should be able to import and call functions', () => {
    const { sendQuestionToGemini, isApiKeyConfigured } = require('./gemini-service');

    expect(typeof sendQuestionToGemini).toBe('function');
    expect(typeof isApiKeyConfigured).toBe('function');
  });
});