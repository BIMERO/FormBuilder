import React from "react";
import { useSelector } from "react-redux";
import { IoArrowBack } from "react-icons/io5";
import { Link } from "react-router-dom";

const Preview = () => {
  const formData = useSelector((state) => ({
    metadata: state.questions.form.metadata,
    questions: state.questions.form.questions,
  }));

  const renderQuestionInput = (question) => {
    switch (question.type) {
      case "short text":
        return (
          <input
            type="text"
            className="w-full p-2 border border-[#D0D5DD] rounded-md mt-1"
          />
        );
      case "long text":
        return (
          <textarea
            className="w-full p-2 border border-[#D0D5DD] rounded-md mt-1"
            rows={4}
          />
        );
      case "number":
        return (
          <input
            type="number"
            className="w-full p-2 border border-[#D0D5DD] rounded-md mt-1"
            max={question.max}
            min={question.min}
          />
        );
      case "link":
        return (
          <input
            type="url"
            className="w-full p-2 border border-[#D0D5DD] rounded-md mt-1"
          />
        );
      case "dropdown":
        return (
          <select className="w-full p-2 border rounded mt-1 bg-white">
            <option value="">Select an option</option>
            {question.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        );
      case "checkboxes":
        return (
          <div
            className={`flex ${
              question.display === "vertical"
                ? "flex-col"
                : "flex-row w-full gap-4 flex-wrap"
            }`}
          >
            {question.options?.map((option) => (
              <div key={option} className="flex items-center">
                <input
                  type="checkbox"
                  id={`${question.id}-${option}`}
                  className="mr-2"
                />
                <label htmlFor={`${question.id}-${option}`}>{option}</label>
              </div>
            ))}
          </div>
        );
      case "radio":
        return (
          <div className="space-y-2 mt-1">
            {question.options?.map((option) => (
              <div key={option} className="flex items-center">
                <input
                  type="radio"
                  id={`${question.id}-${option}`}
                  name={question.id}
                  className="mr-2"
                />
                <label htmlFor={`${question.id}-${option}`}>{option}</label>
              </div>
            ))}
          </div>
        );
      case "image":
        return (
          <span className="border border-[#D0D5DD] p-3 rounded-md block w-full">
            <input
              placeholder="JPEG, JPG & PNG"
              type="file"
              name="imageInput"
              id="imageInput"
              accept="image/png, image/jpeg"
            />
          </span>
        );
      case "file":
        return (
          <span className="border border-[#D0D5DD] p-3 rounded-md block w-full">
            <input
              placeholder="PDF"
              type="file"
              name="FileInput"
              id="FileInput"
              accept="application/pdf"
            />
          </span>
        );
      case "date":
        return (
          <input
            type="date"
            className="w-full p-2 border border-[#D0D5DD] rounded-md mt-1"
          />
        );
      default:
        return <div className="text-red-500">Unsupported question type</div>;
    }
  };

  return (
    <>
      <div className="max-w-[800px] mt-20 mx-auto p-8 bg-[#F9FAFB] rounded-lg shadow-sm border-[#E4E4E7]">
        {/* Form Header */}
        <Link to={"/"} className="text-[#667185] text-2xl cursor-pointer">
          <IoArrowBack />
        </Link>
        <div className="flex items-center justify-between mb-8">
          {formData?.metadata?.logo && (
            <img
              src={formData?.metadata?.logo}
              alt="Form logo"
              className="h-16 mx-auto mb-4"
            />
          )}
        </div>
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-[#101928]">
            {formData?.metadata?.title}
          </h1>
          {formData?.metadata?.description && (
            <p className="text-gray-600 text-sm mt-2">
              {formData?.metadata?.description}
            </p>
          )}
        </div>

        {/* Form Questions */}
        <form className="space-y-6">
          {formData?.questions?.map((question) => (
            <div key={question.id} className="space-y-1">
              <label className="block text-sm font-medium text-[#101928] mb-1">
                {question.questionText}
                {question.required && (
                  <span className="text-red-500 ml-1">*</span>
                )}
              </label>
              {renderQuestionInput(question)}
              {question.helperText && (
                <p className="text-gray-500 text-sm">{question.helperText}</p>
              )}
            </div>
          ))}
        </form>
      </div>
    </>
  );
};

export default Preview;
