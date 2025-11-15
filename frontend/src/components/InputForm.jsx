import React, { useState } from "react";
import axios from "axios";
import { data } from "react-router-dom";

const InputForm = ({ setIsOpen }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState("");

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    let endPoint = isSignup ? "register" : "login";
    await axios
      .post(`http://localhost:5000/api/auth/${endPoint}`, { email, password })
      .then((res) => {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        setIsOpen();
      })
      .catch((err) => {
        console.log("Error:", err.response?.data);
        setError(err.response?.data?.error || "Something went wrong!");
      });
  };
  return (
    <>
      <form action="" className="form" onSubmit={handleOnSubmit}>
        <div className="form-control">
          <label>Email</label>
          <input
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            className="input"
            required
          />
        </div>
        <div className="form-control">
          <label>Password</label>
          <input
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            className="input"
            required
          />
        </div>
        {error && <h6 className="error">{error}</h6>}

        <button type="submit">{isSignup ? "Sign UP" : "Login"}</button>
        <br />
        <br />
        <p
          onClick={() => {
            setIsSignup((prev) => !prev);
          }}
        >
          {isSignup ? "Already have an account" : "Create new account"}
        </p>
      </form>
    </>
  );
};

export default InputForm;
