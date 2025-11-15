import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import axios from "axios";
import foodImage from "../assets/foodImage.png";
import RecipeItems from "../components/RecipeItems";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [allRecipes, setAllRecipes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const recipeData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api");
        if (response.data) {
          setAllRecipes(response.data?.recipes || []);
        }
      } catch (error) {
        console.log("error", error.message);
      }
    };
    recipeData();
  }, []);
  // console.log("All recipes", allRecipes);

  return (
    <>
      <Navbar />
      <section className="home">
        <div className="left">
          <h1>Food Recipe</h1>
          <h5>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illo,
            impedit laborum? Eum laudantium dolorem obcaecati necessitatibus
            esse, dignissimos cum provident debitis iusto dolore, quos quisquam
            doloremque nemo recusandae nobis aliquam possimus reiciendis et
            labore libero asperiores fugit impedit facilis soluta! Adipisci
            voluptates ex deleniti provident quam odio minus voluptatibus non.
          </h5>
          <button onClick={()=> navigate("/addRecipe")}>Share your recipe</button>
        </div>
        <div className="right">
          <img src={foodImage} height="350px" width="400px" />
        </div>
      </section>
      <div className="bg">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path
            fill="#57C785"
            fillOpacity="1"
            d="M0,128L26.7,144C53.3,160,107,192,160,176C213.3,160,267,96,320,69.3C373.3,43,427,53,480,69.3C533.3,85,587,107,640,133.3C693.3,160,747,192,800,202.7C853.3,213,907,203,960,176C1013.3,149,1067,107,1120,112C1173.3,117,1227,171,1280,181.3C1333.3,192,1387,160,1413,144L1440,128L1440,320L1413.3,320C1386.7,320,1333,320,1280,320C1226.7,320,1173,320,1120,320C1066.7,320,1013,320,960,320C906.7,320,853,320,800,320C746.7,320,693,320,640,320C586.7,320,533,320,480,320C426.7,320,373,320,320,320C266.7,320,213,320,160,320C106.7,320,53,320,27,320L0,320Z"
          ></path>
        </svg>
      </div>
      <RecipeItems recipes={allRecipes} />
      <Footer />
    </>
  );
};

export default Home;
