import React, { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  updateMetadata,
  addQuestion,
  swapQuestion,
} from "../redux/QuestionSlice";
import { BsPlus } from "react-icons/bs";
import { useDrop } from "react-dnd";
import ShortText from "../components/ShortText";
import LongText from "../components/LongText";
import Number from "../components/Number";
import Link from "../components/Link";
import DropdownField from "../components/DropdownField";
import CheckboxField from "../components/Checkbox";
import RadioField from "../components/RadioField";
import ImageField from "../components/ImageField";
import FileField from "../components/FileField";
import DateField from "../components/DateField";

const Builder = () => {
  const dispatch = useDispatch();
  const metadata = useSelector((state) => state.questions.form.metadata);
  const questions = useSelector((state) => state.questions.form.questions);

  const handleChange = (e) => {
    dispatch(updateMetadata({ [e.target.name]: e.target.value }));
  };

  console.log(questions);

  const dragOver = useRef(0);
  const dragStart = useRef(0);

  const handleSort = () => {
    if (dragStart.current !== dragOver.current) {
      dispatch(swapQuestion({ from: dragStart.current, to: dragOver.current }));
    }
  };

  const [, drop] = useDrop(() => ({
    accept: "form-field",
    drop: (item) => {
      console.log("Dropped item:", item);
      const baseQuestion = {
        id: crypto.randomUUID(),
        type: item.type,
        questionText: "",
        required: false,
      };

      dispatch(
        addQuestion({
          ...baseQuestion,
        })
      );
    },
  }));

  return (
    <section className="h-full py-7 bg-[#f9fafb]">
      <div className="flex justify-center flex-col items-center">
        <div className="bg-white border border-[#E4E7EC] rounded-lg p-5 flex flex-col items-center justify-center gap-4 mb-6 mx-auto w-full max-w-[580px]">
          <div>
            {questions.length > 0 && (
              <div>
                {metadata.logo ? (
                  <div className="flex flex-col">
                    <img
                      src={metadata.logo}
                      alt="Form logo"
                      className="w-32 h-32 object-cover mb-2"
                    />
                    <button
                      onClick={() => dispatch(updateMetadata({ logo: "" }))}
                      className="text-sm text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            dispatch(
                              updateMetadata({ logo: event.target?.result })
                            );
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                      className="hidden"
                      id="logo-upload"
                    />
                    <label
                      htmlFor="logo-upload"
                      className="text-sm text-[#5C88FB] font-semibold cursor-pointer"
                    >
                      {metadata.logo ? (
                        "Change logo"
                      ) : (
                        <span className="flex items-center gap-1">
                          <BsPlus /> Add Logo
                        </span>
                      )}
                    </label>
                  </div>
                )}
              </div>
            )}
          </div>
          <input
            type="text"
            placeholder="Untitled Form"
            name="title"
            value={metadata.title}
            className="outline-none w-full text-center text-3xl font-semibold border-b"
            onChange={handleChange}
          />
          <input
            type="text"
            name="description"
            value={metadata.description}
            placeholder="Fill in the description"
            className="outline-none w-full text-center text-lg text-[#71717A] font-medium border-b"
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="w-full flex flex-col items-center justify-center gap-4">
        {questions.map((question, index) => {
          return (
            <div
              key={question.id}
              className="w-full flex items-center justify-center gap-4"
              draggable
              onDragStart={() => (dragStart.current = index)}
              onDragEnter={() => (dragOver.current = index)}
              onDragEnd={handleSort}
              onDragOver={(e) => e.preventDefault()}
            >
              {question.type === "short text" && (
                <ShortText question={question} fieldId={question.id} />
              )}
              {question.type === "long text" && (
                <LongText question={question} fieldId={question.id} />
              )}
              {question.type === "number" && (
                <Number question={question} fieldId={question.id} />
              )}
              {question.type === "link" && (
                <Link question={question} fieldId={question.id} />
              )}
              {question.type === "image" && (
                <ImageField question={question} fieldId={question.id} />
              )}
              {question.type === "file" && (
                <FileField question={question} fieldId={question.id} />
              )}
              {question.type === "date" && (
                <DateField question={question} fieldId={question.id} />
              )}
              {question.type === "dropdown" && (
                <DropdownField question={question} fieldId={question.id} />
              )}
              {question.type === "checkboxes" && (
                <CheckboxField question={question} fieldId={question.id} />
              )}
              {question.type === "radio" && (
                <RadioField question={question} fieldId={question.id} />
              )}
            </div>
          );
        })}
      </div>

      <div
        ref={drop}
        className="min-h-20 w-full mt-6 max-w-[580px] mx-auto p-6 rounded-md bg-[#E3EAFB] border border-dashed border-[#175dffe0] flex flex-col gap-4 items-center justify-between"
      >
        <span>Drop form field here</span>
      </div>
    </section>
  );
};

export default Builder;
