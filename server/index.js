require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", require("./routes/auth"));
app.use("/bookings", require("./routes/bookings"));
app.use("/equipment", require("./routes/equipment"));

app.get("/", (req, res) => res.send("Lab booking API is running"));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT, () => console.log("Server started"));
  })
  .catch((err) => console.error(err.message));