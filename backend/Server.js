
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to SmartStock API!");
});

// Test route
app.get("/api/test", (req, res) => {
  res.json({
    message: "SmartStock backend is working!"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SmartStock server running on port ${PORT}`);
});

