import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock OCR / Prescription Analysis API
  app.post("/api/analyze-prescription", async (req, res) => {
    // In a real app, this might call a microservice or an AI model.
    // For MedChain India, we support OCR analysis.
    res.json({
      medicines: [
        { name: "Paracetamol 500mg", dosage: "1-0-1", duration: "5 days" },
        { name: "Amoxicillin 250mg", dosage: "1-1-1", duration: "7 days" }
      ],
      isValid: true,
      patientName: "John Doe",
      doctorName: "Dr. Smith"
    });
  });

  // Analytics API for senior leadership
  app.get("/api/analytics/summary", (req, res) => {
    const { timeframe } = req.query;
    
    // Base values that we'll vary based on timeframe
    let multiplier = 1.0;
    let growth = 12.5;
    
    switch (timeframe) {
      case '7_days':
        multiplier = 0.25;
        growth = 8.2;
        break;
      case '30_days':
        multiplier = 1.0;
        growth = 12.5;
        break;
      case '90_days':
        multiplier = 2.8;
        growth = 15.1;
        break;
      case 'ytd':
        multiplier = 5.2;
        growth = 18.4;
        break;
    }

    res.json({
      revenue: 12500000 * multiplier,
      orders: Math.floor(45000 * multiplier),
      activeUsers: Math.floor(85000 * (0.8 + multiplier * 0.2)),
      growth: growth,
      profitMargin: 28.4 + (multiplier > 1 ? 2.1 : -1.2),
      regionalData: [
        { city: "Mumbai", revenue: 4500000 * multiplier, color: "#10b981" },
        { city: "Bangalore", revenue: 3800000 * multiplier, color: "#3b82f6" },
        { city: "Delhi", revenue: 3200000 * multiplier, color: "#f59e0b" },
        { city: "Chennai", revenue: 1000000 * multiplier, color: "#ef4444" }
      ],
      funnelData: [
        { value: 100, name: 'Visitors', fill: '#16a34a' },
        { value: Math.floor(65 * (0.9 + Math.random() * 0.2)), name: 'Search', fill: '#15803d' },
        { value: Math.floor(30 * (0.9 + Math.random() * 0.2)), name: 'Cart', fill: '#14532d' },
        { value: Math.floor(12 * (multiplier > 1 ? 1.2 : 0.8)), name: 'Orders', fill: '#064e3b' },
      ],
      revenueSeries: [
        { name: 'Jan', rev: 4000 * multiplier, margin: 2400 },
        { name: 'Feb', rev: 3000 * multiplier, margin: 1398 },
        { name: 'Mar', rev: 2000 * multiplier, margin: 9800 },
        { name: 'Apr', rev: 2780 * multiplier, margin: 3908 },
        { name: 'May', rev: 1890 * multiplier, margin: 4800 },
        { name: 'Jun', rev: 2390 * multiplier, margin: 3800 },
        { name: 'Jul', rev: 3490 * multiplier, margin: 4300 },
      ]
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
