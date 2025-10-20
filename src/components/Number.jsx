import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { updateQuestion, deleteQuestion } from "../redux/QuestionSlice";
import { LuMove } from "react-icons/lu";
import DialogModal from "./DialogModal";
import { IoSettingsOutline, IoTrashOutline } from "react-icons/io5";
import { GoHash } from "react-icons/go";

const Number = ({ question, fieldId }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [localSettings, setLocalSettings] = useState({
    maxLength: null,
    minLength: null,
  });

  const toggleRequired = () => {
    dispatch(updateQuestion({ ...question, required: !question.required }));
  };

  const handleDelete = () => {
    dispatch(deleteQuestion(fieldId));
  };

  const applyChanges = () => {
    dispatch(
      updateQuestion({
        id: fieldId,
        maxLength: localSettings.maxLength,
      })
    );
    setOpen(false);
  };

  return (
    <>
      <section className="flex w-full justify-center">
        <div className="flex flex-col bg-white p-6 rounded-l-2xl rounded-br-2xl w-full max-w-[580px] border-2 border-[#E4E4E7] shadow-form">
          <input
            type="text"
            placeholder="Type your question here"
            value={question.questionText}
            className="w-full border-b mb-4 py-2 border-[#E4E7EC] bg-transparent outline-none"
            onChange={(e) =>
              dispatch(
                updateQuestion({ id: fieldId, questionText: e.target.value })
              )
            }
          />

          <input
            type="number"
            disabled
            className="w-full border border-[#E4E7EC] bg-[#fbf8f8] outline-none p-2 rounded-lg"
          />

          {question.helperText && (
            <p className="text-sm text-gray-500 mt-1">{question.helperText}</p>
          )}

          <div className="flex items-center justify-between mt-4">
            <div className="bg-[#E7F6EC] py-1 px-3 rounded-2xl flex items-center gap-1">
              <GoHash color="#40B869" size={16} />

              <p className="text-[#036B26] text-xs font-medium">Number</p>
            </div>

            <div className="flex items-center gap-1">
              <span className="text-sm text-[#667185]">Required</span>
              <input
                type="checkbox"
                checked={question.required}
                onChange={toggleRequired}
              />
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#E4E4E7] flex flex-col items-center justify-center gap-5 py-2 px-1 rounded-r-sm h-fit">
          <span onClick={() => setOpen(true)}>
            <IoSettingsOutline color="#87A9FB" className="cursor-pointer" />
          </span>
          <button draggable>
            <LuMove color="#87A9FB" className="cursor-grabbing" />
          </button>
          <span onClick={handleDelete}>
            <IoTrashOutline className="cursor-pointer text-red-500" />
          </span>
        </div>
      </section>

      <DialogModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Number Settings"
        onPrimary={applyChanges}
      >
        <div className="flex flex-col gap-4">
          <span className="text-sm text-gray-600">Helper Text</span>
          <input
            type="text"
            placeholder="Add helper text you want users to see"
            value={question.helperText}
            className="w-full border border-[#E4E7EC]s outline-none p-2 rounded-lg"
            onChange={(e) =>
              dispatch(
                updateQuestion({ id: fieldId, helperText: e.target.value })
              )
            }
          />

          <label>
            <span className="text-sm text-gray-600">Max Length</span>
            <input
              type="number"
              placeholder="Type your question here"
              className="w-full border border-[#E4E7EC]s outline-none p-2 rounded-lg"
              value={localSettings.maxLength || ""}
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  maxLength: e.target.value ? parseInt(e.target.value) : null,
                })
              }
            />
          </label>

          <label>
            <span className="text-sm text-gray-600">Min Length</span>
            <input
              type="number"
              placeholder="Type your question here"
              className="w-full border border-[#E4E7EC]s outline-none p-2 rounded-lg"
              value={localSettings.maxLength || ""}
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  minLength: e.target.value ? parseInt(e.target.value) : null,
                })
              }
            />
          </label>
        </div>
      </DialogModal>
    </>
  );
};

export default Number;
