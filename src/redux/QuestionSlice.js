import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  form: {
    metadata: {
      id: "",
      title: "Untitled Form",
      description: "",
      logo: "",
    },
    questions: [],
  },
};

const QuestionSlice = createSlice({
  name: "questions",
  initialState,
  reducers: {
    updateMetadata: (state, action) => {
      state.form.metadata = { ...state.form.metadata, ...action.payload };
    },

    addQuestion: (state, action) => {
      const newQuestion = {
        id: crypto.randomUUID(),
        type: action.payload.type,
        questionText: "",
        required: false,
        helperText: "",
      };

      switch (action.payload.type) {
        case "short text":
          state.form.questions.push({
            ...newQuestion,
            maxLength: null,
          });
          break;
        case "long text":
          state.form.questions.push({
            ...newQuestion,
            maxLength: null,
          });
          break;
        case "number":
          state.form.questions.push({
            ...newQuestion,
            maxLength: null,
            minLenght: null,
          });
          break;
        case "link":
          state.form.questions.push({
            ...newQuestion,
          });

          break;

        case "image":
          state.form.questions.push({
            ...newQuestion,
          });
          break;

        case "file":
          state.form.questions.push({
            ...newQuestion,
          });
          break;

        case "dropdown":
          state.form.questions.push({
            ...newQuestion,
            options: [],
          });
          break;
        case "checkboxes":
          state.form.questions.push({
            ...newQuestion,
            options: [],
            display: "vertical",
          });
          break;

        case "radio":
          state.form.questions.push({
            ...newQuestion,
            options: [],
            display: "vertical",
          });
          break;
        case "date":
          state.form.questions.push({
            ...newQuestion,
          });
          break;
      }
    },

    updateQuestion: (state, action) => {
      const { id, ...rest } = action.payload;
      const index = state.form.questions.findIndex((q) => q.id === id);
      if (index !== -1) {
        state.form.questions[index] = {
          ...state.form.questions[index],
          ...rest,
        };
      }
    },

    swapQuestion: (state, action) => {
      const { from, to } = action.payload;
      const temp = state.form.questions[from];
      state.form.questions[from] = state.form.questions[to];
      state.form.questions[to] = temp;
    },

    deleteQuestion: (state, action) => {
      state.form.questions = state.form.questions.filter(
        (question) => question.id !== action.payload
      );
    },
  },
});

export const {
  updateMetadata,
  addQuestion,
  updateQuestion,
  swapQuestion,
  deleteQuestion,
} = QuestionSlice.actions;

export default QuestionSlice.reducer;
