import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// Gemini API Setup
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

// AI Endpoint for Phase Analysis
app.post("/api/ai/analyze-phase", async (req, res) => {
  try {
    const { phaseTitle, phaseDesc } = req.body;
    const prompt = `Actúa como un experto en Arquitectura de Sistemas y Cloud Modernization. 
    Explica por qué la fase "${phaseTitle}" (${phaseDesc}) es crítica para una empresa que migra de sistemas legacy a Cloud. 
    Da 3 consejos técnicos avanzados y específicos para esta fase. 
    Responde en formato Markdown, de forma concisa y profesional.`;

    const model = (ai as any).getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    res.json({ analysis: result.response.text() });
  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: "Error al procesar la solicitud de IA" });
  }
});

// NEW: AI Endpoint for Gamified Ranking
app.post("/api/ai/generate-ranking", async (req, res) => {
  console.log("Ranking request received:", req.body);
  try {
    const { participants } = req.body;
    const prompt = `Eres "Nano Banano", un asistente de IA experto en tecnología y gamificación. 
    Recibiste los resultados de un crucigrama sobre Cloud Migration. 
    Participantes y sus puntos: ${JSON.stringify(participants)}. 
    Genera un Top 3 de ganadores. Para cada uno, inventa un "título honorífico" (ej: Senior Cloud Architect, Legacy Crusher). 
    Termina con un comentario motivador y técnico sobre la importancia de dominar estos conceptos. 
    Usa un tono profesional pero muy dinámico y divertido. Responde en Markdown corto.`;

    const model = (ai as any).getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    res.json({ ranking: result.response.text() });
  } catch (error) {
    console.error("Ranking Error:", error);
    res.status(500).json({ error: "Error al generar el ranking" });
  }
});

// For Vercel / Production: Serve static files
if (process.env.NODE_ENV === "production" || process.env.VERCEL) {
  const distPath = path.join(process.cwd(), "dist");
  app.use(express.static(distPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

// Only start the server if not on Vercel
if (!process.env.VERCEL) {
  const startLocalServer = async () => {
    const PORT = process.env.PORT || 3001;
    if (process.env.NODE_ENV !== "production") {
      const vite = await createViteServer({
        server: { 
          middlewareMode: true,
          hmr: { port: 24679 } 
        },
        appType: "spa",
      });
      app.use(vite.middlewares);
    }
    app.listen(Number(PORT), "0.0.0.0", () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  };
  startLocalServer();
}

// Export for Vercel
export default app;
