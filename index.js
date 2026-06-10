import express from "express";
import "dotenv/config";
import connectDB from "./src/DB/db.js";
import bootstrap from "./src/bootstrap.js";

const app = express();
app.use(express.json());

bootstrap(app);

const PORT = process.env.PORT || 3000;
connectDB().then(() => {
  app.listen(PORT, () =>
    console.log(`🚀 ass10 running on http://localhost:${PORT}`)
  );
}).catch((err) => {
  console.error("❌ Failed to connect to MongoDB:", err.message);
  process.exit(1);
});
