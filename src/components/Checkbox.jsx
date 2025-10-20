import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { updateQuestion, deleteQuestion } from "../redux/QuestionSlice";
import { LuMove, LuRows3 } from "react-icons/lu";
import DialogModal from "./DialogModal";
import {
  IoSettingsOutline,
  IoTrashOutline,
  IoListOutline,
  IoClose,
} from "react-icons/io5";
import { MdOutlineCheckBox } from "react-icons/md";
import { FiPlus } from "react-icons/fi";

const CheckboxField = ({ question, fieldId }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [localOptions, setLocalOptions] = useState([]);
  const [editingOption, setEditingOption] = useState(null);
  const [editedText, setEditedText] = useState("");
  const [chosenOrder, setChosenOrder] = useState("vertical");

  useEffect(() => {
    if (open) {
      const initialOptions = question?.options?.length
        ? [...question.options]
        : ["Option 1", "Option 2", "Option 3"];
      setLocalOptions(initialOptions);
    }
  }, [open, question?.options]);

  const handleDelete = () => {
    dispatch(deleteQuestion(fieldId));
  };

  const toggleRequired = () => {
    dispatch(updateQuestion({ ...question, required: !question.required }));
  };

  const choseDisplay = (order) => {
    setChosenOrder(order);
  };

  const handleAddOption = () => {
    const newOption = `Option ${localOptions.length + 1}`;
    setLocalOptions([...localOptions, newOption]);
    setEditingOption(newOption);
    setEditedText(newOption);
  };

  const handleRemoveOption = (optionToRemove) => {
    if (localOptions.length <= 1) return;
    setLocalOptions(localOptions.filter((option) => option !== optionToRemove));
  };

  const startEditing = (option) => {
    setEditingOption(option);
    setEditedText(option);
  };

  const saveEdit = () => {
    if (!editingOption || !editedText.trim()) return;

    const updatedOptions = localOptions.map((option) =>
      option === editingOption ? editedText.trim() : option
    );

    setLocalOptions(updatedOptions);
    setEditingOption(null);
  };

  const applyChanges = () => {
    dispatch(
      updateQuestion({
        id: fieldId,
        options: localOptions,
        display: chosenOrder,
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

          <div
            className={`flex gap-2 ${
              question?.display === "vertical"
                ? "flex-col"
                : "flex-row w-full flex-wrap justify-between"
            }`}
          >
            {question?.options?.map((option) => (
              <div key={option} className="flex items-center gap-2">
                <input type="checkbox" id={`${fieldId}-${option}`} disabled />
                <label htmlFor={`${fieldId}-${option}`}>{option}</label>
              </div>
            ))}
          </div>

          {question.helperText && (
            <p className="text-sm text-gray-500 mt-3">{question.helperText}</p>
          )}

          <div className="flex items-center justify-between mt-4">
            <div className="bg-[#8350E926] py-1 px-3 rounded-2xl flex items-center gap-1">
              <MdOutlineCheckBox color="#8350E9" size={16} />
              <p className="text-[#8350E9] text-xs font-medium">Checkbox</p>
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
        title="Checkbox Settings"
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
        </div>

        <div className="flex items-center gap-3 mt-4 bg-[#F7F9FC] rounded-lg px-2 py-1 w-fit transition-all">
          <div
            className={`cursor-pointer flex items-center gap-1 text-xs ${
              chosenOrder === "horizontal"
                ? "bg-white text-[#175CFF] py-2 px-3"
                : "bg-transparent text-[#98A2B3]"
            }`}
            onClick={() => choseDisplay("horizontal")}
          >
            <LuRows3 />
            Horizontal
          </div>
          <div
            className={`cursor-pointer flex items-center gap-1 text-xs ${
              chosenOrder === "vertical"
                ? "bg-white text-[#175CFF] py-2 px-3"
                : "bg-transparent text-[#98A2B3]"
            }`}
            onClick={() => choseDisplay("vertical")}
          >
            <IoListOutline />
            Vertical
          </div>
        </div>

        <div className="space-y-4 mt-4">
          {/* Editable Options List */}
          <div className="space-y-2">
            <label className="block text-sm font-medium">Add Options</label>
            <div className="flex flex-col gap-4">
              {localOptions?.map((option) => (
                <div
                  key={option}
                  className="flex items-center justify-between py-2 px-3 border border-[#D0D5DD] rounded-md text-[#98A2B3] text-sm"
                >
                  {editingOption === option ? (
                    <div className="flex items-center gap-2 flex-1">
                      <input
                        value={editedText}
                        onChange={(e) => setEditedText(e.target.value)}
                        onBlur={saveEdit}
                        onKeyDown={(e) => e.key === "Enter" && saveEdit()}
                        className="w-full outline-none border-none p-0"
                        autoFocus
                      />
                    </div>
                  ) : (
                    <>
                      <span
                        onClick={() => startEditing(option)}
                        className="cursor-text hover:bg-gray-50 px-2 py-1 rounded flex-1"
                      >
                        {option}
                      </span>
                      {localOptions.length > 1 && (
                        <button
                          onClick={() => handleRemoveOption(option)}
                          className="text-gray-500 hover:text-red-600"
                          title="Remove"
                        >
                          <IoClose className="h-4 w-4" />
                        </button>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Add New Option */}
          <button
            className="flex items-center gap-2 text-[#667185] text-sm cursor-pointer"
            onClick={handleAddOption}
          >
            <FiPlus /> Add option
          </button>
        </div>
      </DialogModal>
    </>
  );
};

export default CheckboxField;
