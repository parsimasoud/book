import mongoose from "mongoose";

const pageSchema = new mongoose.Schema({
  bookId: String,
  chapterId: String,
  number: Number,
  content: String,
});

export default mongoose.models.Page ||
  mongoose.model("Page", pageSchema);