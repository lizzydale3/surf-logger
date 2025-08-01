const mongoose = require('mongoose');

// Define the embedded Surf Log schema
const surfLogSchema = new mongoose.Schema({
  date: { type: Date, required: true },           // when the surf happened
  notes: String,                                  // optional personal notes
  spot: String                                    // surf spot name
});

// Define the User schema (with embedded surfLogs array)
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true },
  surfLogs: [surfLogSchema]                       // array of surfLog entries
});

// Export the User model
module.exports = mongoose.model('User', userSchema);
