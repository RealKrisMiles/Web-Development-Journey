
const express = require('express')
const app = express()
const port = 3000
const fs = require('fs')
const blog = require('./routes/blog')

// app.use(express.static("public"))
//middleware can chnage the request
app.use('/blog',blog)
//middleware 1 -logger for our application
app.use((req, res, next)=> {
    console.log(req.headers)
    req.kris=77;
    fs.appendFileSync("logs.txt",`${Date.now()} is a ${req.method} \n`)
    console.log(`${Date.now()} is a ${req.method}`)
    next()
  })

  //middleware 2
app.use((req, res, next)=> {
    console.log('m2')
    next()
  })
  

app.get('/', (req, res) => {
  res.send('Hello World!'+ req.kris)
})

app.get('/about', (req, res) => {
    res.send('Hello about World!')
  })

  app.get('/contact', (req, res) => {
    res.send('Hello contact World!')
  })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})