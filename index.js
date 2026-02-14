import express from "express";
import dotenv from "dotenv";
import ContactRoutes from "./routes/contacts.routes.js";
import { connectDB } from "./config/database.js";

// Load .env
dotenv.config();

const app = express();

// Database
connectDB();

/* MIDDLEWARE */
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set("view engine", "ejs");
app.use(express.static("public"));

/* ROUTES */
app.use("/", ContactRoutes);

/* SERVER */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
