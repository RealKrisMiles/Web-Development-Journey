
import mongoose from "mongoose"

export const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI).then(()=>{
        console.log("connection to the db has been made")
    })
    } catch (error) {
        console.log("connection is DB is broken",error.message)
    }
    
}