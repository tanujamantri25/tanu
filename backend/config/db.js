const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    console.log('If you get a Bad Auth error, please check the database username/password in your backend/.env file.');
    process.exit(1);
  }
};

module.exports = connectDB;
