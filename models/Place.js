import mongoose from "mongoose";

const placeSchema = new mongoose.Schema({
  name: String,
  slug: { type: String, unique: true },
  state: String,
  heroImage: String,
  shortDescription: String,
  longDescription: String,
  climate: String,
  bestTimeToVisit: String,
  highlights: [String],
});

export default mongoose.model("Place", placeSchema);
