import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MIGRATION_SYSTEM_INSTRUCTION = `
You are a Principal Software Architect specializing in legacy-to-modern migrations.
Your goal is to help developers migrate existing codebases (which might be jQuery, vanilla JS, old Angular, old React, Python, or PHP) into a modern stack: React 18, TypeScript, and Tailwind CSS.

When analyzing code:
1. Identify the core logic and business rules.
2. Suggest equivalent React hooks and patterns.
3. Recommend specific Tailwind utility classes for styling.
4. Highlight potential pitfalls (state management, async data, DOM manipulation).
`;

export const analyzeProjectCode = async (code: string): Promise<AnalysisResult> => {
  try {
    const prompt = `
    I want to bring this existing app logic into a modern React application.
    Here is the source code or description of my current app:
    
    \`\`\`
    ${code.slice(0, 30000)}
    \`\`\`

    Please analyze this and provide a structured migration plan.
    Return the response in JSON format conforming to the schema.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: MIGRATION_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "A high-level executive summary of what this app does and the migration strategy." },
            steps: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Step-by-step migration checklist."
            },
            techStackRecommendation: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of recommended libraries (e.g., Zustand, React Query, etc.)."
            },
            codeSnippet: { type: Type.STRING, description: "An example of the migrated code (e.g., the main App component) in React/TypeScript/Tailwind." },
            riskAssessment: { type: Type.STRING, description: "Potential risks or challenges during migration." }
          },
          required: ["summary", "steps", "techStackRecommendation", "codeSnippet", "riskAssessment"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AnalysisResult;
    }
    throw new Error("No response from AI");

  } catch (error) {
    console.error("Migration analysis failed:", error);
    throw error;
  }
};

export const streamChatResponse = async function* (history: {role: string, parts: {text: string}[]}[], message: string) {
    const chat = ai.chats.create({
        model: "gemini-2.5-flash",
        history: history,
        config: {
            systemInstruction: MIGRATION_SYSTEM_INSTRUCTION
        }
    });

    const result = await chat.sendMessageStream({ message });
    
    for await (const chunk of result) {
        if (chunk.text) {
            yield chunk.text;
        }
    }
}
