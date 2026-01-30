import express from 'express';
import db from '../db.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { verifyToken } from '../middleware/auth.js';

dotenv.config();

const router = express.Router();

// 🔹 Route LOGIN (admin + avocat)
router.post('/login', async (req, res) => {
  const { email, mot_de_passe } = req.body;

  if (!email || !mot_de_passe) {
    return res.status(400).json({ message: 'Email et mot de passe requis' });
  }

  try {
    // Cherche l'utilisateur par email (peu importe le rôle)
    const [rows] = await db.execute(
      "SELECT * FROM utilisateurs WHERE email = ?",
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Utilisateur non trouvé' });
    }

    const user = rows[0];

    // Vérifie le mot de passe
    const match = await bcrypt.compare(mot_de_passe, user.mot_de_passe);
    if (!match) {
      return res.status(401).json({ message: 'Mot de passe incorrect' });
    }

    // Génère le JWT avec id et role
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES || '1h' }
    );

    // Renvoie token + email + role
    res.json({
      message: 'Connexion réussie',
      token,
      email: user.email,
      role: user.role
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// 🔹 Dashboard sécurisé Admin
router.get('/dashboard/admin', verifyToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Accès refusé' });
  }

  res.json({
    message: `Bienvenue admin !`,
    userId: req.user.id,
    role: req.user.role
  });
});

// 🔹 Dashboard sécurisé Avocat
router.get('/dashboard/avocat', verifyToken, (req, res) => {
  if (req.user.role !== 'avocat') {
    return res.status(403).json({ message: 'Accès refusé' });
  }

  res.json({
    message: `Bienvenue avocat !`,
    userId: req.user.id,
    role: req.user.role
  });
});

export default router;
