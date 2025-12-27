
import { GoogleGenAI } from "@google/genai";
import { Employee } from "../types";

export const getPerformanceInsights = async (employee: Employee): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `
    Generate a professional 2-paragraph performance summary for the following employee:
    Name: ${employee.firstName} ${employee.lastName}
    Role: ${employee.role}
    Department: ${employee.department}
    Joined: ${employee.joinDate}
    Status: ${employee.status}

    The summary should sound like an HR professional's review. Highlight potential strengths based on their role and suggest one area for future growth.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });
    return response.text || "Unable to generate insights at this time.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to AI service. Please check your API key.";
  }
};

export const getSmartSearchHelp = async (query: string, employees: Employee[]): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const employeeDataStr = JSON.stringify(employees.map(e => ({ name: `${e.firstName} ${e.lastName}`, dept: e.department, role: e.role })));
  
  const prompt = `
    You are an HR Assistant. Based on this employee list: ${employeeDataStr}
    Answer the following query concisely: "${query}"
    If searching for a person, provide their department and role. If asking for counts, calculate them.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "I couldn't find an answer for that.";
  } catch (error) {
    return "Assistant unavailable.";
  }
}
