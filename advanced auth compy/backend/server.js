import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connectDB } from "./DBcoonection/connectDB.js"
import authRoutes from "./routes/authRoutes.js"

const app = express()
const port = 3000

app.use(cors())
dotenv.config()
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.use('api/auth',authRoutes)

app.listen(process.env.PORT, () => {
    connectDB()  
  console.log(`Example app listening on port ${port}`)
})