import React from "react";
import "./App.css";
import axios from "axios";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Favourite from "./pages/Favourite";
import MyRecipe from "./pages/MyRecipe";
import AddFoodRecipe from "./pages/AddFoodRecipe";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/my-recipe" element={<MyRecipe />} />
        <Route path="/favourite" element={<Favourite />} />
        <Route path="/addRecipe" element={<AddFoodRecipe />} />
      </Routes>
    </>
  );
};

export default App;
