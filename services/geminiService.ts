
import { GoogleGenAI, Type } from "@google/genai";

export const generateLessonNote = async (subject: string, grade: string, topic: string) => {
  // Initialize Gemini client with the mandated environment variable directly
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Act as an expert Nigerian educator. Generate a comprehensive lesson note for the following:
  Subject: ${subject}
  Grade: ${grade}
  Topic: ${topic}
  
  Ensure the content follows the NERDC (Nigerian Educational Research and Development Council) curriculum standards.
  Include:
  1. Learning Objectives
  2. Content Summary
  3. Instructional Materials
  4. Step-by-step presentation
  5. Evaluation/Quiz questions
  
  Format the response in clean Markdown.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    // Accessing .text as a property as per current SDK guidelines
    return response.text;
  } catch (error) {
    console.error("Error generating lesson note:", error);
    throw error;
  }
};

export const generateExamQuestions = async (subject: string, grade: string, topic: string, count: number = 5) => {
  // Initialize Gemini client with the mandated environment variable directly
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `Generate ${count} objective exam questions with 4 options (A, B, C, D) and indicate the correct answer for:
  Subject: ${subject}
  Grade: ${grade}
  Topic: ${topic}
  
  Follow the NERDC curriculum. Return ONLY the JSON array matching this structure:
  [{"question": "...", "options": ["A) ...", "B) ...", "C) ...", "D) ..."], "answer": "A"}]`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              answer: { type: Type.STRING }
            },
            required: ["question", "options", "answer"]
          }
        }
      }
    });
    // response.text property provides the output string for parsing
    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Error generating exam questions:", error);
    throw error;
  }
};