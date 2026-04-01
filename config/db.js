// 1. Importer mysql2
const mysql = require("mysql2");

// 2. Créer une connexion à la base de données
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "maryem_belouaar_product_db"
});

// 3. Afficher un message de succès ou d'erreur
db.connect((err) => {
  if (err) {
    console.log("Erreur de connexion MySQL :", err.message);
  } else {
    console.log("Connexion MySQL réussie");
  }
});

// 4. Exporter la connexion
module.exports = db;