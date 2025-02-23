
const express = require('express')
const app = express()
const mongoose = require('mongoose')
const port = 3000
const employee = require('./models/employee')

mongoose.connect('mongodb://localhost:27017/company')

  let names = ["Alice", "Bob", "Charlie", "Diana", "Ethan", "Fiona", "George", "Hannah", "Ivan", "Julia"];
  let salaries = [50000, 60000, 55000, 70000, 45000, 80000, 75000, 65000, 90000, 85000];
  let languages = ["English", "Spanish", "French", "German", "Chinese", "Japanese", "Russian", "Italian", "Arabic", "Portuguese"];
  let cities = ["New York", "London", "Tokyo", "Paris", "Sydney", "Berlin", "Dubai", "Toronto", "Singapore", "Los Angeles"];

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
  res.render('index',{foo:'FOO'})
})
app.get('/generate', async(req, res) => {
    //generate random data
    
       let e = await employee.create({
        name: names[Math.floor(Math.random() * 10)],
        salary: salaries[Math.floor(Math.random() * 10)],
        language: languages[Math.floor(Math.random() * 10)],
        city: cities[Math.floor(Math.random() * 10)],
        isManager: true
       })
       await e.save()
        
    
    res.render('index',{foo:'FOO'})
  })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
