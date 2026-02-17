import mongoose from "mongoose";

const mediaSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  price: { type: Number, default: 0 },
  fileUrl: { type: String, required: true }, // <-- change here
  mediaType: { type: String, enum: ["photo", "video"], required: true },
  album: { type: mongoose.Schema.Types.ObjectId, ref: "Album", default: null },
  photographer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
}, { timestamps: true });

const Media = mongoose.model("Media", mediaSchema);

export default Media;
