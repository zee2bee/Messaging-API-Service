const mongoose = require("mongoose");

// This database will be deleted after project finalization. Please create another one for future use

const MONGO_URI =
  "mongodb+srv://mezee2bee_db:qwerty12300@wapdaprojectmicroservic.d0eog9f.mongodb.net/Messaging?retryWrites=true&w=majority";

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB Atlas Connected"); // Success message to be displayed when database is running fine
  } catch (error) {
    console.error("MongoDB connection failed:", error.message); // Error message to be displayed in case of any issues
    process.exit(1);
  }
};

module.exports = connectDB;
