const express = require("express");
const {
  getRecipes,
  getRecipe,
  editRecipe,
  deleteRecipe,
  addRecipe,
  upload
} = require("../controllers/recipeController");
const verifyToken = require("../middleware/auth");

const router = express.Router();


router.get("/", getRecipes);
router.get("/:id", getRecipe);
router.post("/addRecipe", upload.single('image'), verifyToken, addRecipe);
router.put("/:id", editRecipe);
router.delete("/:id", deleteRecipe);


module.exports = router;