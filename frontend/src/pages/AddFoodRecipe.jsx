import React, { useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddFoodRecipe = () => {
  const navigate = useNavigate();
  const [recipeData, setRecipeData] = useState({
    title: "",
    ingredients: "",
    instructions: "",
    time: "",
    image: null,
  });

  const onHandleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setRecipeData((prev) => ({ ...prev, image: files[0] }));
    } else {
      setRecipeData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const onHandleSubmit = async (e) => {
    e.preventDefault();
    console.log(recipeData);
    await axios
      .post("http://localhost:5000/api/addRecipe", recipeData, {
        headers: {
          "Content-Type": "multipart/form-data",
          authorization: "bearer " + localStorage.getItem("token"),
        },
      })
      .then(() => navigate("/"));
  };
  return (
    <>
      <Navbar />
      <div className="container">
        <form className="form" onSubmit={onHandleSubmit}>
          <div className="form-control">
            <label>Title</label>
            <input
              type="text"
              name="title"
              className="input"
              onChange={onHandleChange}
              required
            />
          </div>

          <div className="form-control">
            <label>Time</label>
            <input
              type="text"
              name="time"
              className="input"
              onChange={onHandleChange}
              required
            />
          </div>

          <div className="form-control">
            <label>Ingredients (comma separated)</label>
            <textarea
              name="ingredients"
              className="input-textarea"
              rows="5"
              onChange={onHandleChange}
              required
            ></textarea>
          </div>

          <div className="form-control">
            <label>Instructions (comma separated)</label>
            <textarea
              name="instructions"
              className="input-textarea"
              rows="5"
              onChange={onHandleChange}
              required
            ></textarea>
          </div>

          <div className="form-control">
            <label>Recipe Image</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              className="input"
              onChange={onHandleChange}
              required
            />
          </div>

          <button type="submit">Add Recipe</button>
        </form>
      </div>
    </>
  );
};

export default AddFoodRecipe;
