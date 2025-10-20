import { configureStore } from "@reduxjs/toolkit";
import QuestionReducer from "./QuestionSlice";

export const store = configureStore({
  reducer: {
    questions: QuestionReducer,
  },
});
