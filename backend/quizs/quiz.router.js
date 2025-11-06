const express = require("express");
const router = express.Router();
const QuizModel = require("./quiz.model");

// ✅ 1. Categories route first
router.get("/categories", async (req, res) => {
  try {
    const categories = await QuizModel.distinct("category");
    res.json({ success: true, categories });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error while fetching categories" });
  }
});

router.get("/:category", async (req, res) => {
  const { category } = req.params;
  const quizs = await QuizModel.find({ category: category });
  res.send(quizs);
});

module.exports = router;
