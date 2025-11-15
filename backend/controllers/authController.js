const express = require("express");
const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

module.exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res
        .status(400)
        .json({ success: false, message: "All fields are required!" });

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res
        .status(400)
        .json({ success: false, message: "User already exist!" });

    // has password
    const hashedPasswrod = await bcrypt.hash(password, 12);

    // create new user
    const newUser = new User({
      email,
      password: hashedPasswrod,
    });

    let token = jwt.sign(
      { id: newUser._id, email: newUser.email },
      process.env.SECRET_KEY,
      { expiresIn: "1h" }
    );
    await newUser.save();

    return res.status(200).json({
      success: true,
      message: "User register successfully.",
      user: { email: newUser, token },
    });
  } catch (error) {
    console.log("Error", error.message);
    return res.status(500).json({
      success: false,
      message: "Something went wrong!",
      error: error.message,
    });
  }
};

module.exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res
        .status(400)
        .json({ success: false, message: "All field are required!" });
    // check if user exists
    const user = await User.findOne({ email });
    if (!user)
      return res
        .status(400)
        .json({ success: true, message: "Invalid credential" });

    // compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res
        .status(400)
        .json({ success: false, message: "Invalid credential" });

    let token = jwt.sign({ email, id: user._id }, process.env.SECRET_KEY, {
      expiresIn: "1hr",
    });
    return res.status(200).json({
      success: true,
      message: "Login successfully",
      user: { name: user.name, email: user.email, token },
    });
  } catch (error) {
    console.log("Error", error.message);
    res.status(500).json({ success: true, message: "Something went wrong!" });
  }
};

module.exports.getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    return res.status(200).json({ success: true, message: "user data", user });
  } catch (error) {
    console.log("Error", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Something went wrong!" });
  }
};
