// server.js
import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import tripRoutes from "./routes/tripRoutes.js";
import Place from "./models/Places.js";   
import Advice from "./models/Advice.js"; 

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ---- MongoDB Connection ----
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB Error:", err));

// ---- JSON FILE PATH (still needed only for contacts)
const contactsFilePath = path.join(__dirname, "data", "contacts.json");

// ---- ROUTES ----

// AUTH APIs
app.use("/api/auth", authRoutes);

// TRIP APIs
app.use("/api/trips", tripRoutes);

// ✅ ALL PLACES — FROM MONGODB
app.get("/api/places", async (req, res) => {
  try {
    const places = await Place.find().sort({ name: 1 });
    res.json(places);
  } catch (err) {
    console.error("Error fetching places:", err);
    res.status(500).json({ message: "Cannot load places" });
  }
});

// ✅ SINGLE PLACE — BY SLUG
app.get("/api/places/slug/:slug", async (req, res) => {
  try {
    const place = await Place.findOne({ slug: req.params.slug });

    if (!place) {
      return res.status(404).json({ message: "Place not found" });
    }

    res.json(place);
  } catch (err) {
    console.error("Error fetching place:", err);
    res.status(500).json({ message: "Cannot load place" });
  }
});

// (Optional) SINGLE PLACE BY Mongo _id
app.get("/api/places/id/:id", async (req, res) => {
  try {
    const place = await Place.findById(req.params.id);

    if (!place) {
      return res.status(404).json({ message: "Place not found" });
    }

    res.json(place);
  } catch (err) {
    console.error("Error fetching place by id:", err);
    res.status(500).json({ message: "Cannot load place" });
  }
});

// ✅ ALL ADVICE TOPICS — FROM MONGODB
app.get("/api/advice", async (req, res) => {
  try {
    const adviceList = await Advice.find().sort({ title: 1 });
    res.json(adviceList);
  } catch (err) {
    console.error("Error fetching advice:", err);
    res.status(500).json({ message: "Cannot load advice" });
  }
});

// ✅ SINGLE ADVICE TOPIC — BY SLUG
app.get("/api/advice/:slug", async (req, res) => {
  try {
    const advice = await Advice.findOne({ slug: req.params.slug });

    if (!advice) {
      return res.status(404).json({ message: "Advice not found" });
    }

    res.json(advice);
  } catch (err) {
    console.error("Error fetching advice by slug:", err);
    res.status(500).json({ message: "Cannot load advice item" });
  }
});

// CONTACT FORM — still using JSON file
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message)
    return res.status(400).json({ message: "All fields required" });

  const raw = fs.readFileSync(contactsFilePath, "utf-8");
  const contacts = raw ? JSON.parse(raw) : [];

  const newContact = {
    id: contacts.length + 1,
    name,
    email,
    message,
    createdAt: new Date().toISOString(),
  };

  contacts.push(newContact);

  fs.writeFileSync(contactsFilePath, JSON.stringify(contacts, null, 2));
  res.status(201).json({ message: "Form submitted" });
});

// ---- START SERVER ----
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
