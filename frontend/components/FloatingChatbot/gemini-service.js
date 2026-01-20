// gemini-service.js - API integration layer for Google Gemini

/**
 * Sends a question to the Gemini API and returns the response
 * @param {string} question - The user's question
 * @returns {Promise<string>} - The AI's response
 */
export const sendQuestionToGemini = async (question) => {
  if (typeof window === 'undefined') {
    throw new Error('Gemini API calls are only available on the client side');
  }

  // Dynamically import the module when needed
  const { GoogleGenerativeAI } = await import("@google/generative-ai");

  try {
    const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    // Prepare the prompt to ensure it stays within the Todo application context
    const prompt = `You are an AI assistant for a Todo application. Answer the user's question about the Todo application features and usage. If the question is unrelated to Todo applications, politely decline and explain that you can only help with Todo-related inquiries.

    User question: ${question}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;

    if (!response.text()) {
      throw new Error('Gemini API returned empty response');
    }

    return response.text();
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error(`Gemini API error: ${error.message}`);
  }
};

/**
 * Validates if the API key is properly configured
 * @returns {boolean} - True if API key is set, false otherwise
 */
export const isApiKeyConfigured = () => {
  if (typeof window === 'undefined') {
    return false; // Not on client side, so can't verify
  }
  return !!process.env.NEXT_PUBLIC_GEMINI_API_KEY && process.env.NEXT_PUBLIC_GEMINI_API_KEY !== 'your_gemini_api_key_here';
};