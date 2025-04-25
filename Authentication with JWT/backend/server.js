const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const dotenv = require('dotenv')
const app = express()
const port = 3000
const useRouter = require("./routes/inforoutes")

dotenv.config();

app.use(express.json())
app.use(cors());

const dbName = "Authentication"
app.use('/user',useRouter)

mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("mongoDB has been connected")
    app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
}).catch((err)=> console.log("failed connection",err))

app.get('/', (req, res) => {
  res.send('Hello World!')
})



