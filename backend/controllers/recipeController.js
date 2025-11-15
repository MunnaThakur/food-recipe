const express = require("express");
const Recipe = require("../models/Recipe");
const multer = require("multer");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/images");
  },
  filename: function (req, file, cb) {
    const filename = Date.now() + "-" + file.fieldname;
    cb(null, filename);
  },
});

exports.upload = multer({ storage: storage });

exports.getRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find();

    if (recipes.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No data found!",
      });
    }

    return res.status(200).json({
      success: true,
      count: recipes.length,
      recipes,
    });
  } catch (error) {
    console.log("Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

exports.getRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res
        .status(404)
        .json({ success: false, message: "Recipe note found!" });
    }

    return res.status(200).json({ success: true, message: recipe });
  } catch (error) {
    console.log("Error", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error!" });
  }
};

exports.addRecipe = async (req, res) => {
  console.log("Hello user", req.user);
  const { title, ingredients, instructions, time } = req.body;
  const coverImage = req.file ? req.file.filename : null;

  try {
    if (!title || !ingredients || !instructions || !time ) {
      return res
        .status(400)
        .json({ message: "Required feilds can't be empty " });
    }
    const newRecipe = new Recipe({
      title,
      ingredients: Array.isArray(ingredients) ? ingredients : ingredients.split(","),
      instructions: Array.isArray(instructions) ? instructions : instructions.split(","),
      time,
      coverImage
    });
    await newRecipe.save();
    return res.status(201).json({
      success: true,
      message: "Recipe added successfully!",
      data: newRecipe,
    });
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.editRecipe = async (req, res) => {
  try {
    const { title, ingredients, instruction, time } = req.body;
    if (!title || !ingredients || !instruction || !time) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }
    const recipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!recipe) {
      return res
        .status(404)
        .json({ success: true, message: "Recipe not found!" });
    }
    return res.status(200).json({
      success: true,
      message: "Recipe update successfully",
      data: recipe,
    });
  } catch (error) {
    console.log("Error", error.message);
    return res
      .status(404)
      .json({ success: false, message: "Internal server error!" });
  }
};

exports.deleteRecipe = async (req, res) => {};
