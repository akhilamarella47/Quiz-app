const express = require("express");
const app = express();
const cors = require("cors");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const quizRouter = require("./quizs/quiz.router");

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cors());

mongoose.connect("mongodb+srv://faangtech:faang@cluster0.slogiat.mongodb.net/faang?appName=Cluster0")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.use("/quizs", quizRouter);

app.listen(3500, () => console.log("Server running on 3500"));
