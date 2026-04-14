// ── SCRIPT DE CRÉATION DES ADMINS ──
// Lance ce script UNE SEULE FOIS avec : node seed-admins.js
// Il va créer les 2 comptes admin dans MongoDB

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

const ADMINS = [
  { name: "Admin Principal",   email: "***SUPPRIMÉ***", password: "***SUPPRIMÉ***", city: "Yaoundé", phone: "***SUPPRIMÉ***", role: "admin" },
  { name: "Admin Secondaire",  email: "***SUPPRIMÉ***", password: "***SUPPRIMÉ***", city: "Yaoundé", phone: "***SUPPRIMÉ***", role: "admin" },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connecté à MongoDB");

    for (const admin of ADMINS) {
      const exists = await User.findOne({ email: admin.email });
      if (exists) {
        console.log(`⚠️  Admin déjà existant : ${admin.email}`);
        continue;
      }
      const hashed = await bcrypt.hash(admin.password, 10);
      await User.create({ ...admin, password: hashed });
      console.log(`✅ Admin créé : ${admin.email}`);
    }

    console.log("\n🎉 Admins créés avec succès !");
    console.log("Admin 1 : ***SUPPRIMÉ*** / ***SUPPRIMÉ***");
    console.log("Admin 2 : ***SUPPRIMÉ*** / ***SUPPRIMÉ***");
    process.exit(0);
  } catch (err) {
    console.error("❌ Erreur :", err.message);
    process.exit(1);
  }
}

seed();
