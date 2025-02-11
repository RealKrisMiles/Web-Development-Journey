const express = require('express')
const app = express()
const port = 3000

//to access the static file
app.use(express.static('public'))


//app.get or app.post or app.put or app.delete(path,handler)
app.get('/', (req, res) => {
    res.send('Hello sWorld!')
})

app.get('/about', (req, res) => {
    res.send('Hello about!')
})
app.get('/contact', (req, res) => {
    res.send('Hello contact!')
})
// app.get('/blog/:slug/:second', (req, res) => {
//     //lodic to fetch ${slug} thr db
//     res.send(`Hello ${req.params.slug} and ${req.params.second}`)
// })

app.get('/blog/:slug',(req,res)=>{
    //for url = http://127.0.0.1:3000/blog/hehe?mode=dark&region=karnataka
    res.send(`hello there blog ${req.params.slug}`)
    console.log(req.params) //{ slug: 'hehe' }
    console.log(req.query) //{ mode: 'dark', region: 'karnataka' }
})

// app.get('/blog/intro-to-js', (req, res) => {
//     //lodic to fetch intro to js from thr db
//     res.send('Hello intro-to-js!')
// })
// app.get('/blog/intro-to-python', (req, res) => {
//     //lodic to fetch intro to python from thr db
//     res.send('Hello python!')
// })


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
