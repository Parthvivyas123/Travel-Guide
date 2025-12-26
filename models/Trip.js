import mongoose from "mongoose";

const tripSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    destination: { type: String, required: true },
    startDate: String,
    endDate: String,
    notes: String,
  },
  { timestamps: true }
);

export default mongoose.model("Trip", tripSchema);
