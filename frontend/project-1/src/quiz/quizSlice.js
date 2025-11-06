import { createSlice } from "@reduxjs/toolkit";

const quizSlice = createSlice({
  name: "quiz",
  initialState: {
    selectedCategory: null,
    userAnswers: {},
    results: null,
  },
  reducers: {
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setAnswer: (state, action) => {
      const { questionId, answer } = action.payload;
      state.userAnswers[questionId] = answer;
    },
    calculateResults: (state, action) => {
      const { quizData } = action.payload;
      let correct = 0;
      let incorrect = 0;

      quizData.forEach((q) => {
        if (state.userAnswers[q.id] === q.correctAnswer) correct++;
        else incorrect++;
      });

      state.results = { correct, incorrect };
    },
  },
});

export const { setCategory, setAnswer, calculateResults } = quizSlice.actions;
export default quizSlice.reducer;
