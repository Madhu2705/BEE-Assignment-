const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoUrl = process.env.MONGO_URL; // ✅ Load env variable
    if (!mongoUrl) throw new Error("Missing MONGO_URL in .env file");

    await mongoose.connect(mongoUrl, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("MongoDB connected ✅");
  } catch (err) {
    console.error("MongoDB connection failed ❌", err.message);
    throw err;
  }
};

module.exports = connectDB;
