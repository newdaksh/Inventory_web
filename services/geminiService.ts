import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
// In a real app, process.env.API_KEY would be populated. 
// Since we cannot guarantee it in this demo env, we wrap usage.
const apiKey = process.env.API_KEY || 'dummy-key';
const ai = new GoogleGenAI({ apiKey });

export const generateBusinessInsight = async (prompt: string): Promise<string> => {
    if (apiKey === 'dummy-key') {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve("I'm currently running in demo mode. To get real AI insights, please configure the API_KEY environment variable. However, based on your mock data, your sales seem strong on weekends!");
            }, 1000);
        });
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                 systemInstruction: "You are a helpful business assistant for a small Kirana store owner in India. Provide concise, actionable insights about sales, inventory, and business growth. Currency is INR (₹)."
            }
        });
        return response.text || "Sorry, I couldn't generate a response.";
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "Sorry, I encountered an error connecting to the AI service.";
    }
};