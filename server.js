import cors from "cors";
import "dotenv/config";
import express from "express";
import connectDB from "./config/db.js";
import Diagnostic from "./models/Diagnostic.js";
import User from "./models/User.js";

connectDB();

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));

app.post("/diagnostico", async (req, res) => {
  const { texto } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) return res.status(500).json({ error: "Falta GEMINI_API_KEY en el servidor" });
  if (!texto) return res.status(400).json({ error: "Falta el texto del síntoma" });

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `Actúa como un mecánico experto. Analiza este síntoma: "${texto}"\nDevuelve estrictamente un JSON con esta estructura:\n{"causes": ["causa 1", "causa 2"], "severity": "BAJA|MEDIA|ALTA|CRITICA", "estimatedCost": "rango en MXN", "recommendation": "que hacer de inmediato"}` }] }],
          // Esto fuerza a Gemini a responder siempre con JSON
          generationConfig: { responseMimeType: "application/json" }
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || data?.error) {
      if (response.status === 429) {
        return res.status(429).json({ error: "Límite de peticiones alcanzado. Espera un minuto." });
      }
      return res.status(response.ok ? 500 : response.status).json({ error: data?.error?.message || "Error de IA" });
    }

    let parsedResult;
    try {
      parsedResult = JSON.parse(data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}");
    } catch(e) {
      return res.status(502).json({ error: "El modelo no devolvió un JSON válido" });
    }

    let user = await User.findOne();
    if (!user) user = await User.create({ name: "Demo User", email: "demo@garagereal.com", password: "123" });

    const severities = ["BAJA", "MEDIA", "ALTA", "CRITICA"];
    let sev = (parsedResult.severity || "").toUpperCase();
    if (!severities.includes(sev)) sev = "MEDIA";

    const diagDoc = await Diagnostic.create({
      user: user._id,
      originalText: texto,
      causes: parsedResult.causes || ["Desconocido"],
      severity: sev,
      estimatedCost: parsedResult.estimatedCost || "Variable",
      recommendation: parsedResult.recommendation || "Consultar mecánico",
    });

    return res.json({ resultado: diagDoc });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
});

app.listen(port, () => console.log(`Servidor en http://localhost:${port}`));