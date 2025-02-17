import mongoose from "mongoose";

const randomSchema = new mongoose.Schema({
    name: String,
    salary:Number,
    language: String,
    city:String,
    isManager:Boolean
  });


  export const Random = mongoose.model('Random',randomSchema);