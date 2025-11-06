import React from "react";
import { useSelector } from "react-redux";

function ResultPage() {
  const results = useSelector((state) => state.quiz.results);

  if (!results) return null;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Results</h2>
      <p>✅ Correct: {results.correct}</p>
      <p>❌ Incorrect: {results.incorrect}</p>
    </div>
  );
}

export default ResultPage;
