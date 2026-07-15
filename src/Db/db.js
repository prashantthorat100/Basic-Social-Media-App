const mongoose = require('mongoose');

async function connectDb() {
  await mongoose.connect(
    "mongodb+srv://prashant:5ebDsfHk64W1umYx@cluster0.nuer57c.mongodb.net/mediaApp",
  );
  console.log("Connected to DB");
  
}

module.exports = connectDb;