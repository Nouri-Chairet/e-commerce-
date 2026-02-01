require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    if (!process.env.MONGO_URI) {
      console.error("❌ ERREUR: MONGO_URI n'est pas défini dans le fichier .env");
      process.exit(1);
    }

    if (!process.env.JWT_SECRET) {
      console.error("❌ ERREUR: JWT_SECRET n'est pas défini dans le fichier .env");
      process.exit(1);
    }

    await connectDB(process.env.MONGO_URI);
    
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Erreur lors du démarrage du serveur:", error.message);
    process.exit(1);
  }
}

start();
