
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
};

module.exports = connectDB;



// const mongoose = require("mongoose");

// let cached = global.mongoose;

// if (!cached) {
//   cached = global.mongoose = { conn: null, promise: null };
// }

// const connectDB = async () => {
//   if (cached.conn) return cached.conn;

//   if (!cached.promise) {
//     cached.promise = mongoose.connect(process.env.MONGO_URI);
//   }

//   try {
//     cached.conn = await cached.promise;
//     console.log("MongoDB Connected");
//     return cached.conn;
//   } catch (error) {
//     cached.promise = null;
//     throw error;
//   }
// };

// module.exports = connectDB;

