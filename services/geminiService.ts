
import { GoogleGenAI, Type } from "@google/genai";
import { Level, Language, QuizQuestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getExplanation = async (
  conceptName: string,
  userQuestion: string,
  level: Level,
  language: Language
) => {
  const model = 'gemini-3-flash-preview';
  const prompt = `
    You are an expert science tutor called ScienceViz AI.
    Explain the scientific concept of "${conceptName}" to a ${level} level student.
    The student's specific question is: "${userQuestion}"
    
    Guidelines:
    - Use clear, age-appropriate language.
    - Be scientifically accurate.
    - Use analogies where helpful.
    - Format with markdown.
    - Respond strictly in ${language}.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
  });

  return response.text;
};

export const generateQuiz = async (
  conceptName: string,
  level: Level,
  language: Language
): Promise<QuizQuestion[]> => {
  const model = 'gemini-3-flash-preview';
  const prompt = `Generate a 3-question multiple choice quiz about "${conceptName}" for a ${level} student in ${language}. 
  Focus on identifying common misconceptions.
  Each question must have exactly 4 options.
  Provide a detailed explanation for why the correct answer is right.`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
            correctAnswer: { type: Type.INTEGER, description: "Index of the correct answer (0-3)" },
            explanation: { type: Type.STRING }
          },
          required: ["question", "options", "correctAnswer", "explanation"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse quiz", e);
    return [];
  }
};
