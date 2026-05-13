import express from "express";
import { createServer as createViteServer } from "vite";
import app from "./api/index"; // Import the app with AI logic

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
    console.log(`Local server running on http://localhost:${PORT}`);
  });
};

startLocalServer();
