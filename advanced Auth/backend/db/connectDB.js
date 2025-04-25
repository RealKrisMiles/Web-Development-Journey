import mongoose from "mongoose";
export const connectDB = async()=>{
    try {
        console.log("mongodb connecting")
        const conn = await mongoose.connect(process.env.MONGO_URI).then(()=>{
            console.log("connection to mongodb is made")
        })
    } catch (error) {
        console.log("there has been an error",error.message)
    }
}