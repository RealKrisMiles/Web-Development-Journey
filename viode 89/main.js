const express = require('express')
const blog = require('./routes/blog')
const shop = require('./routes/shop')



const app = express()
const port = 3000

app.use(express.static("public")) //using middleware
app.use('/blog', blog)
app.use('/shop', shop)


app.get('/', (req, res) => {
    console.log("hey this is get request")
    res.send('Hello World!')
})

app.post('/', (req, res) => {
    console.log("hey this is post request")
    res.send('Hello World post!')
})

app.put('/', (req, res) => {
    console.log("hey this is put request")
    res.send('Hello World put!')
})

app.delete('/', (req, res) => {
    console.log("hey this is delete request")
    res.send('Hello World delete!')
})

app.get("/index",(req,res)=>{
    console.log("this is index something")
    res.sendFile('templates/index.html',{root:__dirname})
})

app.get("/api",(req,res)=>{
   
    res.json({a:1,b:2,c:3, name : ["kris","miles"]})
})


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})



        // //chaining of request

        // app.get('/', (req, res) => {
        //     console.log("hey this is get request")
        //     res.send('Hello World!')
        // }).post('/', (req, res) => {
        //     console.log("hey this is post request")
        //     res.send('Hello World post!')
        // }).put('/', (req, res) => {
        //     console.log("hey this is put request")
        //     res.send('Hello World put!')
        // }).delete('/', (req, res) => {
        //     console.log("hey this is delete request")
        //     res.send('Hello World delete!')
        // }).listen(port, () => {
        //     console.log(`Example app listening on port ${port}`)
        // })