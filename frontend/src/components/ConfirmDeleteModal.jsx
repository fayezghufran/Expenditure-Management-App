import React, { useEffect, useState } from "react";
import { RiCloseLine } from "react-icons/ri";

const ConfirmDeleteModal = ({ isOpen, onClose, onConfirm }) => {
  const [showModal, setShowModal] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShowModal(true);
      setClosing(false);
    } else if (showModal) {
      setClosing(true);
      setTimeout(() => setShowModal(false), 300);
    }
  }, [isOpen]);

  if (!showModal) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/50 ${
          closing ? "animate-fadeOut" : "animate-fadeIn"
        }`}
      ></div>

      {/* Modal box */}
      <div
        className={`bg-white rounded-lg shadow-xl w-[90%] sm:w-[400px] p-4 sm:p-6 relative transform ${
          closing ? "animate-fadeOutDown" : "animate-fadeInUp"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-2 sm:pb-3">
          <h2 className="text-base sm:text-lg font-semibold text-gray-800">
            Confirm Deletion
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            aria-label="Close modal"
          >
            <RiCloseLine className="text-lg sm:text-xl" />
          </button>
        </div>

        {/* Body */}
        <div className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-600">
          Are you sure you want to{" "}
          <span className="text-red-600 font-semibold">delete</span> this
          expense? This action cannot be undone.
        </div>

        {/* Footer */}
        <div className="flex justify-end mt-5 sm:mt-6 space-x-2 sm:space-x-3">
          <button
            onClick={onClose}
            className="bg-gray-200 text-gray-800 py-1.5 sm:py-2 px-4 rounded-lg hover:bg-gray-300 transition text-sm sm:text-base"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="bg-gradient-to-r from-red-500 to-red-600 text-white py-1.5 sm:py-2 px-4 sm:px-5 rounded-lg hover:from-red-600 hover:to-red-700 transition text-sm sm:text-base"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDeleteModal;
