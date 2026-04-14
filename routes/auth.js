const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Générer un token JWT
const generateToken = (user) => jwt.sign(
  { id: user._id, email: user.email, role: user.role, name: user.name },
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);

// ── INSCRIPTION ── POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const { name, city, phone, email, password } = req.body;

    if (!name || !city || !phone || !email || !password)
      return res.status(400).json({ message: "Tous les champs sont requis." });

    const exists = await User.findOne({ email });
    if (exists)
      return res.status(400).json({ message: "Cet email est déjà utilisé." });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, city, phone, email, password: hashed });

    res.status(201).json({
      token: generateToken(user),
      user: { id: user._id, name: user.name, email: user.email, city: user.city, phone: user.phone, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});

// ── CONNEXION ── POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Email et mot de passe requis." });

    const user = await User.findOne({ email });
    if (!user)
      return res.status(401).json({ message: "Email ou mot de passe incorrect." });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(401).json({ message: "Email ou mot de passe incorrect." });

    res.json({
      token: generateToken(user),
      user: { id: user._id, name: user.name, email: user.email, city: user.city, phone: user.phone, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});

module.exports = router;
