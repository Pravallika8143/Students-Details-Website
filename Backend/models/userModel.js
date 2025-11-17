const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true,
  },
  phoneNumber: {
    type: String,
    required: true,
    trim: true,
  },
  role: { type: String},
}, { timestamps: true });
 
var usersModel=mongoose.model("model", userSchema);
module.exports = usersModel;