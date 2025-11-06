import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CategoryList from "./components/CategoryList";
import QuizPage from "./components/QuizPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<CategoryList />} />
        <Route path="/quiz/:category" element={<QuizPage />} />
      </Routes>
    </Router>
  );
}

export default App;
