import { GoogleGenAI } from "@google/genai";
import { AIMode } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getGeminiExplanation = async (
  problemTitle: string, 
  topic: string, 
  mode: AIMode
): Promise<string> => {
  if (!apiKey) {
    return "Error: API Key is missing. Please check your environment configuration.";
  }

  const model = "gemini-2.5-flash";
  
  let prompt = "";
  const baseInstruction = `You are an expert Data Structures and Algorithms tutor specializing in the Dart programming language. The user is studying ${topic}. Use clear, structured Markdown.`;

  switch (mode) {
    case 'topic_guide':
      prompt = `${baseInstruction} Provide a comprehensive study guide for "${topic}" in Dart.
      
      Structure your response exactly like this:
      
      ## 🧠 Core Concept
      Explain the concept simply using a real-world analogy.
      
      ## 🛠 Dart Toolkit
      List essential classes (e.g., \`List\`, \`Map\`, \`Set\`, \`Queue\`) and key methods. Use code blocks for syntax.
      
      ## 💡 Strategic Patterns
      Explain common interview tricks or patterns for this topic.
      
      ## ⚡ Complexity Reference
      Provide Markdown tables for Time Complexity.
      For the topic "Arrays & Hashing", YOU MUST provide TWO separate tables:
      1. **List (Array) Operations**
      2. **Map/Set (Hash) Operations**
      
      Table format (use this header):
      | Operation | Average Case | Worst Case |
      | :--- | :--- | :--- |
      
      Ensure the tables are formatted correctly in Markdown.`;
      break;
    case 'explain':
      prompt = `${baseInstruction} Explain the problem "${problemTitle}". 
      
      ## 📝 Mental Model
      Provide a clear conceptual overview.
      
      ## 🧠 Intuition
      Explain the logic behind the efficient solution.
      
      ## ⏳ Complexity
      Discuss Time and Space Complexity.`;
      break;
    case 'hint':
      prompt = `${baseInstruction} Provide 3 progressive hints for "${problemTitle}". 
      
      ## 💡 Hint 1
      Focus on the starting point or data structure choice.
      
      ## 💡 Hint 2
      Focus on the specific "trick" or algorithm pattern.
      
      ## 💡 Hint 3
      A small Dart code snippet (not the full solution) illustrating the core logic.`;
      break;
    case 'solution':
      prompt = `${baseInstruction} Provide the optimal Dart solution for "${problemTitle}".
      
      ## 💻 Optimal Solution
      Write clean, commented Dart code.
      
      ## 🔍 Key Methods
      Explain specific Dart methods used (e.g., \`.fold\`, \`.putIfAbsent\`).
      
      ## ⚠️ Common Pitfalls
      What mistakes do candidates often make?`;
      break;
  }

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: "You are a helpful, encouraging, and technically precise coding tutor. Always use Markdown headers (##), bullet points, tables, and code blocks to structure your response beautifully.",
      }
    });
    return response.text || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI service. Please check your network or API key.";
  }
};