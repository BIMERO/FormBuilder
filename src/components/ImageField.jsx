import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateQuestion, deleteQuestion } from "../redux/QuestionSlice";
import { LuMove } from "react-icons/lu";
import DialogModal from "./DialogModal";
import {
  IoSettingsOutline,
  IoTrashOutline,
  IoImageOutline,
} from "react-icons/io5";

const ImageField = ({ question, fieldId }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);

  const handleDelete = () => {
    dispatch(deleteQuestion(fieldId));
  };

  const toggleRequired = () => {
    dispatch(updateQuestion({ ...question, required: !question.required }));
  };

  const applyChanges = () => {
    dispatch(
      updateQuestion({
        id: fieldId,
        helperText: question.helperText,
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

          <span className="border border-[#D0D5DD] p-3 rounded-md">
            <input
              placeholder="JPEG, JPG & PNG"
              type="file"
              name="imageInput"
              id="imageInput"
              accept="image/png, image/jpeg"
              disabled
            />
          </span>

          {question.helperText && (
            <p className="text-sm text-gray-500 mt-3">{question.helperText}</p>
          )}

          <div className="flex items-center justify-between mt-4">
            <div className="bg-[#FBF1F1] py-1 px-3 rounded-2xl flex items-center gap-1">
              <IoImageOutline color="#514A4A" size={16} />
              <p className="text-[#514A4A] text-xs font-medium">Image</p>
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
        title="Radio Settings"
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
      </DialogModal>
    </>
  );
};

export default ImageField;
