import mongoose from "mongoose";

const chapterSchema = new mongoose.Schema({
  title: String,
  number: Number,
  bookId: String, // 👈 همین درسته
});

export default mongoose.models.Chapter ||
  mongoose.model("Chapter", chapterSchema);