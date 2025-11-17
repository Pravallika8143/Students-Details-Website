const usersModel = require("../models/userModel");
const adminsModel = require("../models/adminModel");

exports.loginUser = async (req, res) => {
  try {
    const { username, phoneNumber } = req.body;

    if (!username || !phoneNumber) {
      return res.json({ message: "Username and phone number are required" });
    }

    const user = await usersModel.findOne({
      username: username,
      phoneNumber: phoneNumber,
    });

    if (!user) {
      return res.json({ message: "Invalid username or phone number" });
    }

    return res.json({
      message: "User login successful",
      user: {
        id: user._id,
        username: user.username,
        phoneNumber: user.phoneNumber,
      },
    });
  } catch (error) {
    return res.json({
      message: "Internal server error",
      error: error.message,
    });
  }
};


exports.loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({ message: "Email and password are required" });
    }

    const admin = await adminsModel.findOne({ email, password });

    if (!admin) {
      return res.json({ message: "Invalid admin credentials" });
    }

    res.json({
      message: "Admin login successful",
      admin: { id: admin._id, email: admin.email },
    });
  } catch (error) {
    res.json({ message: "Internal server error", error: error.message });
  }
};
