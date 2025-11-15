const dotenv = require("dotenv").config();
const express = require("express");
const connectToMongoDB = require("./config/db");
const cors = require("cors");
const recipeRoute = require("./routes/recipeRoute");
const authRouter = require("./routes/authRoute")

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static('public'))

// Routes
app.use("/api", recipeRoute);
app.use("/api/auth", authRouter);

// Start server after DB connection
connectToMongoDB().then(() => {
  app.listen(PORT, () =>
    console.log(`✅ Server running on http://localhost:${PORT}`)
  );
});
