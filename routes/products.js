// importer express
const express = require("express");

// importer la connexion MySQL
const db = require("../config/db");

// créer le routeur
const router = express.Router();

// GET /products : récupérer tous les produits
router.get("/", (req, res) => {
  const sql = "SELECT * FROM products";

  db.query(sql, (err, result) => {
    if (err) {
      res.status(500).json({ message: "Erreur lors de la récupération des produits" });
    } else {
      res.json(result);
    }
  });
});

// POST /products : ajouter un produit
router.post("/", (req, res) => {
  const { name, price, quantity, category } = req.body;

  const sql = "INSERT INTO products (name, price, quantity, category) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, price, quantity, category], (err, result) => {
    if (err) {
      res.status(500).json({ message: "Erreur lors de l'ajout du produit" });
    } else {
      res.status(201).json({
        message: "Produit ajouté avec succès",
        id: result.insertId
      });
    }
  });
});

// exporter le routeur
module.exports = router;