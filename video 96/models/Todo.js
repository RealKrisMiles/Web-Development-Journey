import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  desc: { type: String, required: true },
  isDone: { type: Boolean, required: true }
});

export const Todo = mongoose.model('Todo', todoSchema);