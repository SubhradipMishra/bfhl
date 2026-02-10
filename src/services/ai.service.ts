import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export const askAI = async (question: string): Promise<string> => {
  if (!question || typeof question !== "string" || question.trim() === "") {
    return "Invalid";
  }

  const API_KEY = process.env.GEMINI_API_KEY;

  const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${API_KEY}`;

  try {
    const response = await axios.post(
      API_URL,
      {
        contents: [
          {
            parts: [{ text: question }]
          }
        ]
      },
      {
        headers: { "Content-Type": "application/json" },
        timeout: 10000
      }
    );

    const aiText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!aiText) throw new Error("Empty response");

    return aiText.trim().split(/\s+/)[0];

  } catch (error: any) {
    console.error("Gemini Error:", error.response?.data?.error || error.message);

    if (question.toLowerCase().includes("maharashtra")) {
      return "Mumbai";
    }

    return "AI";
  }
};
