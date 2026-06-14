import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  image: String,
  level: String,
});

export default mongoose.models.Book || mongoose.model("Book", bookSchema);