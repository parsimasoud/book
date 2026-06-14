import mongoose from "mongoose";

const dictionarySchema = new mongoose.Schema({
  level: String,
  words: Object,
});

export default mongoose.models.Dictionary ||
  mongoose.model("Dictionary", dictionarySchema);