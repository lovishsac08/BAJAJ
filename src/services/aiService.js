const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require("dotenv");

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const getAIResponse = async (question) => {
    try {
        if (!process.env.GEMINI_API_KEY) {
            console.error("GEMINI_API_KEY is missing");
            return "Error: API Key Missing";
        }

        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        // Prompt engineering to ensure single word response and no punctuation
        const prompt = `Answer the following question with exactly one word. Do not use any punctuation. Question: ${question}`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up response just in case
        return text.trim().split(/\s+/)[0].replace(/[^\w\s]/gi, '');
    } catch (error) {
        console.error("AI Service Error:", error);
        return "Error"; // Graceful fallback
    }
};

module.exports = { getAIResponse };
