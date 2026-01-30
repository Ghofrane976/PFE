import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import demandesRoutes from './routes/demandes.js';
import adminRoutes from './routes/admin.js';
import path from 'path';

dotenv.config();
const app = express();

// 🔹 Parser JSON et URL encoded
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🔹 CORS
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));

// 🔹 Dossier uploads accessible pour téléchargement
app.use('/uploads', express.static(path.join(path.resolve(), 'uploads')));

// 🔹 Routes
app.use('/admin', adminRoutes);
app.use('/demandes', demandesRoutes);

// 🔹 Test serveur
app.get('/', (req, res) => res.send("Backend association OK !"));

// 🔹 Lancer le serveur
app.listen(process.env.PORT || 5000, () => console.log("🚀 Serveur lancé"));
