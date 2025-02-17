import mongoose from 'mongoose';
import express from 'express';
import { Random } from './models/Random.js';

app.set('view engine','ejs');

(async () => {
  // Connect to MongoDB
  let con = await mongoose.connect('mongodb://localhost:27017/Random');

  const app = express();


  const port = 3000;


  let names = ["Alice", "Bob", "Charlie", "Diana", "Ethan", "Fiona", "George", "Hannah", "Ivan", "Julia"];
  let salaries = [50000, 60000, 55000, 70000, 45000, 80000, 75000, 65000, 90000, 85000];
  let languages = ["English", "Spanish", "French", "German", "Chinese", "Japanese", "Russian", "Italian", "Arabic", "Portuguese"];
  let cities = ["New York", "London", "Tokyo", "Paris", "Sydney", "Berlin", "Dubai", "Toronto", "Singapore", "Los Angeles"];

  app.get('/', async (req, res) => {
 
    const random = new Random({
      name: names[Math.floor(Math.random() * 10)],
      salary: salaries[Math.floor(Math.random() * 10)],
      language: languages[Math.floor(Math.random() * 10)],
      city: cities[Math.floor(Math.random() * 10)],
      isManager: true
    });

    // await random.save();

    // res.render('index',{foo:'FOO'});
  });



  app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });
})();