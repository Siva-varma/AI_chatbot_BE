const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});

async function generateResponse(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: prompt,
    config: {
      systemInstruction: "I want you to give me a detailed response to my question. the response should be in in a good format and should be easy to read. Please do try to use html tag in your response for a good reading experience for user.give it in a good format.",
    },
  });

  return response.text;
}

module.exports = generateResponse;
