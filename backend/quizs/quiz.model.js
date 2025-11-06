const mongoose = require("mongoose");

const quizSchema = new mongoose.Schema({
  category: String,
  id: String,
  correctAnswer: String,
  incorrectAnswers: [String],
  question: {
    text: String,
  },
  tags: [String],
  type: String,
  difficulty: { 
    type: String, 
    enum: ["easy", "medium", "hard"], 
    default: "medium" 
  },
  regions: [String],
  isNiche: { 
    type: Boolean, 
    default: false 
  }
});

var QuizModel = mongoose.model("quiz", quizSchema,"quizs");
module.exports=QuizModel;
