const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/taskDB")
.then(()=> console.log("MongoDB Connected"));

app.use("/", require("./routes/authRoutes"));
app.use("/tasks", require("./routes/taskRoutes"));

app.listen(3000, 
    ()=> console.log("Server running on port 3000"));