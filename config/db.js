// config/db.js
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log(" MongoDB Connected");
    console.log("Host:", mongoose.connection.host);   
    console.log("Port:", mongoose.connection.port);   
    console.log("DB Name:", mongoose.connection.name);
    
  } catch (error) {
    console.error(" MongoDB connection error:", error.message);
    process.exit(1); 
  }
};

module.exports = connectDB;
