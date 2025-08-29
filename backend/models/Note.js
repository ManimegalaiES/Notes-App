import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, minlength: 3, maxlength: 100 },
    content: { type: String, required: true, minlength: 5 },
  },
  { timestamps: true }
);

export default mongoose.model("Note", noteSchema);
