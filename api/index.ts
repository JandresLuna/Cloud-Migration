import express from "express";
import { GoogleGenAI } from "@google/genai";

const app = express();
app.use(express.json());

// Gemini API Setup
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

// AI Endpoint for Phase Analysis
app.post("/api/ai/analyze-phase", async (req, res) => {
  try {
    const { phaseTitle, phaseDesc } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "GEMINI_API_KEY is not defined in Vercel" });
    }

    const model = (ai as any).getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(`Actúa como un experto en Arquitectura de Sistemas y Cloud Modernization. 
    Explica por qué la fase "${phaseTitle}" (${phaseDesc}) es crítica para una empresa que migra de sistemas legacy a Cloud. 
    Da 3 consejos técnicos avanzados y específicos para esta fase. 
    Responde en formato Markdown, de forma concisa y profesional.`);
    
    const response = await result.response;
    const text = response.text();
    
    res.json({ analysis: text });
  } catch (error: any) {
    console.error("Gemini Error:", error);
    res.status(500).json({ 
      error: "Error en la IA", 
      details: error.message,
      stack: error.stack 
    });
  }
});

// AI Endpoint for Gamified Ranking
app.post("/api/ai/generate-ranking", async (req, res) => {
  try {
    const { participants } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "GEMINI_API_KEY is not defined in Vercel" });
    }

    const model = (ai as any).getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(`Eres "Nano Banano", un asistente de IA experto en tecnología y gamificación. 
    Recibiste los resultados de un crucigrama sobre Cloud Migration. 
    Participantes y sus puntos: ${JSON.stringify(participants)}. 
    Genera un Top 3 de ganadores. Para cada uno, inventa un "título honorífico" (ej: Senior Cloud Architect, Legacy Crusher). 
    Termina con un comentario motivador y técnico sobre la importancia de dominar estos conceptos. 
    Usa un tono profesional pero muy dinámico y divertido. Responde en Markdown corto.`);
    
    const response = await result.response;
    const text = response.text();

    res.json({ ranking: text });
  } catch (error: any) {
    console.error("Ranking Error:", error);
    res.status(500).json({ 
      error: "Error en el Ranking", 
      details: error.message 
    });
  }
});

export default app;
