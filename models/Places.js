// Backend/src/models/Place.js
import mongoose from "mongoose";

const placeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true }, // e.g. "mumbai"
    state: { type: String },
    heroImage: { type: String },
    shortDescription: { type: String },
    longDescription: { type: String },
    climate: { type: String },
    bestTimeToVisit: { type: String },
    highlights: [{ type: String }],
  },
  { timestamps: true }
);

const Place = mongoose.model("Place", placeSchema);

export default Place;
