import React, { useEffect, useRef } from "react";
import ReactDOM from "react-dom";
import { IoClose } from "react-icons/io5";

const DialogModal = ({
  isOpen,
  onClose,
  title,
  children,
  onPrimary = () => {},
  onSecondary = null,
}) => {
  const modalRef = useRef(null);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    if (isOpen) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => (document.body.style.overflow = original);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // close when clicking backdrop
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose?.();
  };

  const handleSecondary = () => {
    if (onSecondary) onSecondary();
    else onClose?.();
  };

  const modalNode = (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(15, 23, 42, 0.6)" }}
      aria-modal="true"
      role="dialog"
      aria-labelledby={title ? "modal-title" : undefined}
    >
      <div
        ref={modalRef}
        className="w-full max-w-2xl bg-white rounded-lg shadow-lg overflow-hidden px-6 py-4"
        role="document"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b">
          {title ? (
            <h3 id="modal-title" className="text-[#101928] font-medium">
              {title}
            </h3>
          ) : (
            <div />
          )}

          <button aria-label="Close modal" onClick={onClose}>
            <IoClose className="size-5" />
          </button>
        </div>

        <div className="p-6">{children}</div>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleSecondary}
            className="bg-red-600 text-white rounded-md py-1 px-5 cursor-pointer border-[#D0D5DD]"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onPrimary}
            className="bg-[#5C88FB] text-white rounded-md py-1 px-5 cursor-pointer"
          >
            Apply Changes
          </button>
        </div>
      </div>
    </div>
  );

  return ReactDOM.createPortal(modalNode, document.body);
};

export default DialogModal;
