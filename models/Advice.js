import mongoose from "mongoose";

const destinationSchema = new mongoose.Schema(
  {
    name: String,       // e.g. "Goa"
    bestTime: String,   // e.g. "October – March"
    priceRange: String, // e.g. "₹1000–2500 for water sports"
    notes: String,
  },
  { _id: false }
);

const sectionSchema = new mongoose.Schema(
  {
    heading: String,
    body: String,
  },
  { _id: false }
);

const adviceSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true }, // "what-to-wear"
    title: { type: String, required: true },              // "What to Wear"
    subtitle: String,
    icon: String,
    sections: [sectionSchema],     // paragraphs
    tips: [String],                // bullet points
    destinations: [destinationSchema], // best time + price info
  },
  { timestamps: true }
);

const Advice = mongoose.model("Advice", adviceSchema);

export default Advice;
