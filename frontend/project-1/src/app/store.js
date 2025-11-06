import { configureStore } from "@reduxjs/toolkit";
import { quizApi } from "../quiz/quizApi";
import quizReducer from "../quiz/quizSlice";

export const store = configureStore({
  reducer: {
    [quizApi.reducerPath]: quizApi.reducer,
    quiz: quizReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(quizApi.middleware),
});
