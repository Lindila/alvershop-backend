const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const { protect, adminOnly } = require("../middleware/auth");

// ── LISTE TOUS LES PRODUITS ── GET /api/products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});

// ── AJOUTER UN PRODUIT (admin) ── POST /api/products
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { name, category, price, image, stock } = req.body;
    if (!name || !category || !price || stock === undefined)
      return res.status(400).json({ message: "Champs requis manquants." });

    const product = await Product.create({ name, category, price, image, stock });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});

// ── MODIFIER UN PRODUIT (admin) ── PUT /api/products/:id
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ message: "Produit non trouvé." });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});

// ── SUPPRIMER UN PRODUIT (admin) ── DELETE /api/products/:id
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Produit non trouvé." });
    res.json({ message: "Produit supprimé avec succès." });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});

module.exports = router;
