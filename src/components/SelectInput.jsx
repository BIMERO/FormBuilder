import React from "react";
import clsx from "clsx";

export const SelectInput = React.forwardRef(
  (
    {
      options = [],
      label,
      placeholder,
      value,
      disabled,
      onChange,
      error,
      item_disabled,
      extraClass,
      optional = false,
      emptyOptions = "No options available",
      wrapperclass,
    },
    ref
  ) => {
    return (
      <div className={clsx("grid w-full items-center gap-1", wrapperclass)}>
        {/* Label Section */}
        {label && (
          <div className="flex items-center justify-between">
            <label
              className="font-bold text-deep-grey leading-[20.3px]"
              htmlFor={label}
            >
              {label}
            </label>
            {optional && (
              <span className="font-medium text-placeholder leading-[20.3px]">
                Optional
              </span>
            )}
          </div>
        )}

        {/* Select Dropdown */}
        <div
          className={clsx(
            "relative w-full",
            disabled && "opacity-50 cursor-not-allowed",
            error && "border-danger"
          )}
        >
          <select
            ref={ref}
            id={label}
            className={clsx(
              "w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary",
              disabled && "bg-[#F0F2F5]",
              error && "border-danger focus:ring-0",
              extraClass
            )}
            value={value || ""}
            disabled={disabled}
            onChange={(e) => onChange && onChange(e.target.value)}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}

            {options.length === 0 ? (
              <option disabled>{emptyOptions}</option>
            ) : (
              options.map((option, index) => (
                <option
                  key={index}
                  value={option.value}
                  disabled={item_disabled}
                >
                  {option.label}
                </option>
              ))
            )}
          </select>
        </div>
      </div>
    );
  }
);
