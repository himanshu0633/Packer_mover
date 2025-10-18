const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
  name: String,
  lastName: String,
  contactN: String,
  email: String,
  mDate: String,
  mFrom: String,
  mTo: String,
  message: String,
}, { timestamps: true });

module.exports = mongoose.model("Contact", contactSchema);
