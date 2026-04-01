// 1. Importe Express
const express = require("express");

// importer la connexion MySQL
const db = require("./config/db");

// importer les routes products
const productsRoutes = require("./routes/products");

// 2. Initialise une application Express
const app = express();

// 3. Ajoute le middleware pour lire le JSON
app.use(express.json());

// route GET /
app.get("/", (req, res) => {
  res.send("Bienvenue sur l’API Produits");
});

// utiliser les routes products
app.use("/products", productsRoutes);

// 4. Définit le port 5000
const PORT = 5000;

// 5. Affiche un message dans la console lorsque le serveur démarre
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});