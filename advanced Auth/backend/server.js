import express, { json } from 'express'
import { connectDB } from './db/connectDB.js'
import dotenv from 'dotenv'
import authRoutes from './routes/authRoutes.js'

dotenv.config()

const app = express()
const port = 3000

app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.use('/api/auth',authRoutes)

app.listen(port, () => {
    connectDB()
  console.log(`Example app listening on port ${port}`)
})