import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

// Google ki official library initialize kar rahe hain
const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY });

export async function POST(req: Request) {
  try {
    const prompt = "Create a list of three open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. These questions are for a feedback website and should be suitable for a diverse audience. Avoid personal or sensitive topics, focusing instead on universal themes that encourage friendly interaction and constructive feedback. For example, your output should be structured like this: 'What did you like most about our service?||How can we improve your experience next time?||Would you recommend us to a friend?'. Ensure the questions are intriguing and contribute to a positive and welcoming environment.";

    // Naye SDK se content generate kar rahe hain
    const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite', 
        contents: prompt,
    });

    // Response se text nikal rahe hain
    const text = response.text;
    
    if (!text) {
        throw new Error("AI se koi text generate nahi hua.");
    }

    // Text ko '||' se alag karke array bana rahe hain
    const messages = text.split('||').map((msg) => msg.trim());

    return NextResponse.json({ 
      success: true, 
      messages: messages 
    }, { status: 200 });

  } catch (error: any) {
    console.error("AI Error: ", error);
    return NextResponse.json(
      { 
        success: false,
        message: error.message || "Failed to generate suggestions" 
      },
      { status: 500 }
    );
  }
}