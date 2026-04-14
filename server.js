const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ── MIDDLEWARE ──
app.use(cors({
  origin: [process.env.CLIENT_URL, "http://localhost:5173"],
  credentials: true,
}));
app.use(express.json());

// ── CONNEXION MONGODB ──
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connecté avec succès"))
  .catch((err) => console.error("❌ Erreur MongoDB :", err.message));

// ── ROUTES ──
app.use("/api/auth", require("./routes/auth"));
app.use("/api/products", require("./routes/products"));
app.use("/api/users", require("./routes/users"));

// ── ROUTE DE TEST ──
app.get("/", (req, res) => {
  res.json({ message: "AlverShop API fonctionne ✅" });
});

// ── DÉMARRAGE ──
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Serveur démarré sur le port ${PORT}`));
