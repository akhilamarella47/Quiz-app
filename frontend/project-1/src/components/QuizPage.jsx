import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function QuizPage() {
  const { category } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [score, setScore] = useState(null);

  useEffect(() => {
    if (category) {
      fetch(`http://localhost:3500/quizs/${category}`)
        .then((res) => res.json())
        .then((data) => {
          setQuestions(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching quiz:", err);
          setLoading(false);
        });
    }
  }, [category]);

  const handleSelect = (qid, option) => {
    setAnswers({ ...answers, [qid]: option });
  };

  const handleSubmit = () => {
    let correct = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) correct++;
    });
    setScore(correct);
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading questions...</p>;

  return (
    <div style={styles.container}>
      <button onClick={() => navigate("/")} style={styles.backBtn}>
        ← Back
      </button>
      <h2 style={styles.title}>
        Quiz: {category.replaceAll("_", " ").toUpperCase()}
      </h2>

      {score === null ? (
        <>
          {questions.map((q, index) => (
            <div key={index} style={styles.card}>
              <h3>
                {index + 1}. {q.question.text}
              </h3>
              <div style={styles.options}>
                {[...q.incorrectAnswers, q.correctAnswer]
                  .sort(() => Math.random() - 0.5)
                  .map((option, i) => (
                    <label key={i} style={styles.optionLabel}>
                      <input
                        type="radio"
                        name={q.id}
                        value={option}
                        checked={answers[q.id] === option}
                        onChange={() => handleSelect(q.id, option)}
                      />
                      {option}
                    </label>
                  ))}
              </div>
            </div>
          ))}
          {questions.length > 0 && (
            <button onClick={handleSubmit} style={styles.button}>
              Submit
            </button>
          )}
        </>
      ) : (
        <div style={styles.resultBox}>
          <h3>🎯 You scored {score} / {questions.length}</h3>
          {questions.map((q, i) => (
            <div key={i} style={styles.resultCard}>
              <p><strong>{i + 1}. {q.question.text}</strong></p>
              <p>✅ Correct: <span style={{ color: "green" }}>{q.correctAnswer}</span></p>
              <p>
                ❌ Your Answer:{" "}
                <span style={{
                  color: answers[q.id] === q.correctAnswer ? "green" : "red",
                }}>
                  {answers[q.id] || "Not answered"}
                </span>
              </p>
            </div>
          ))}
          <button onClick={() => navigate("/")} style={styles.button}>
            Back to Categories
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    width: "600px",
    margin: "40px auto",
    padding: "20px",
    background: "#f9f9f9",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  title: { textAlign: "center", color: "#333" },
  card: {
    background: "#fff",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "15px",
    marginBottom: "15px",
  },
  options: { display: "flex", flexDirection: "column", marginTop: "10px" },
  optionLabel: { marginBottom: "8px" },
  button: {
    display: "block",
    margin: "20px auto 0",
    padding: "10px 20px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  backBtn: {
    background: "#555",
    color: "#fff",
    padding: "6px 10px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    marginBottom: "15px",
  },
  resultBox: { textAlign: "center" },
  resultCard: {
    border: "1px solid #ddd",
    borderRadius: "6px",
    padding: "10px",
    margin: "10px 0",
    background: "#fff",
    textAlign: "left",
  },
};

export default QuizPage;
