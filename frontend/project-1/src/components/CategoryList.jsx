import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function CategoryList() {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:3500/quizs/categories")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setCategories(data.categories);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📚 Quiz Categories</h2>
      <div style={styles.grid}>
        {Array.isArray(categories) &&
          categories.map((cat, i) => (
            <div
              key={i}
              style={styles.card}
              onClick={() => navigate(`/quiz/${cat}`)}
            >
              {cat.replaceAll("_", " ").toUpperCase()}
            </div>
          ))}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "20px", textAlign: "center" },
  title: { marginBottom: "20px", color: "#333" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
    gap: "15px",
  },
  card: {
    background: "#fff",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    cursor: "pointer",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    transition: "0.3s",
  },
};

export default CategoryList;
