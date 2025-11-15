import React from "react";
import { BsStopwatchFill } from "react-icons/bs";
import { FaHeart } from "react-icons/fa";

const RecipeItems = ({ recipes }) => {
  return (
    <>
      <div className="card-container" style={{ marginBottom: "40px" }}>
        {recipes?.map((item, index) => {
          return (
            <div className="card" key={index}>
              <img
                src={`http://localhost:5000/images/${item.coverImage}`}
                width="120px"
                height="100px"
                alt=""
              />
              <div className="card-body">
                <div className="title">{item.title}</div>
                <div className="icons">
                  <div className="timer">
                    <BsStopwatchFill />{item.time}
                  </div>
                  <FaHeart />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default RecipeItems;
