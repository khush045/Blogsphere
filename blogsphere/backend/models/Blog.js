import mongoose from "mongoose"

const commentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  username: { type: String, required: true },
  text: { type: String, required: true }
}, { timestamps: true })

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String },
  image: { type: String },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  likes: { type: Number, default: 0 },
  comments: [commentSchema]
}, { timestamps: true })

export default mongoose.model("Blog", blogSchema)
