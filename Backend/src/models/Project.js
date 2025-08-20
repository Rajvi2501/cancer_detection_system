import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  image: String,
  link: String,
}, { timestamps: true });

export default mongoose.model('Project', projectSchema);
