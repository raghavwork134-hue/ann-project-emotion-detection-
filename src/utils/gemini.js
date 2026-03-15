import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);

export const getEasyExplanation = async (topic) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Student is confused about "${topic}". Explain this concept in 2-3 very simple lines like I'm 10 years old. Use a relatable analogy.`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Don't worry! Take a deep breath. Try rewinding the video by 30 seconds to catch the concept again.";
  }
};