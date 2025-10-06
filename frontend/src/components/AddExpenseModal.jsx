import React, { useEffect, useState } from "react";
import { RiCloseLine } from "react-icons/ri";
import { FaBoxOpen, FaRupeeSign, FaCalendarAlt, FaUser } from "react-icons/fa";
import { toast } from "react-toastify";

const AddExpenseModal = ({ isOpen, onClose, onSave, expense }) => {
  const [showModal, setShowModal] = useState(false);
  const [closing, setClosing] = useState(false);

  // Get logged-in user from localStorage
  const loggedInUser = JSON.parse(localStorage.getItem("user")) || { name: "" };

  // form state
  const [formData, setFormData] = useState({
    name: loggedInUser.name,
    item: "",
    amount: "",
    date: "",
  });

  // Populate fields if editing
  useEffect(() => {
    if (expense) {
      setFormData(expense);
    } else {
      setFormData({ name: loggedInUser.name, item: "", amount: "", date: "" });
    }
  }, [expense, loggedInUser.name]);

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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    toast.success("Added successfully");
    onClose();
    setFormData({ name: loggedInUser.name, item: "", amount: "", date: "" });
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/50 backdrop-blur-sm ${
          closing ? "animate-fadeOut" : "animate-fadeIn"
        }`}
      ></div>

      {/* Modal */}
      <div
        className={`bg-white rounded-lg shadow-2xl w-[95%] sm:w-[450px] p-4 sm:p-6 relative transform ${
          closing ? "animate-fadeOutDown" : "animate-fadeInUp"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-2 sm:pb-3">
          <h2 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            {expense ? "Edit Expenditure" : "Add Expenditure"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 transition cursor-pointer"
            aria-label="Close modal"
          >
            <RiCloseLine className="text-xl sm:text-2xl" />
          </button>
        </div>

        {/* Form */}
        <div className="mt-4 sm:mt-6 space-y-4 sm:space-y-5">
          {/* Name (Disabled) */}
          <div className="relative">
            <FaUser className="absolute top-3 left-3 text-gray-400" />
            <input
              type="text"
              name="name"
              value={formData.name}
              disabled
              className="w-full pl-10 pr-3 border border-gray-200 rounded-lg p-2 text-sm sm:text-base bg-gray-100 text-gray-600 cursor-not-allowed"
              placeholder="Enter your name"
            />
          </div>
          {/* Item */}
          <div className="relative">
            <FaBoxOpen className="absolute top-3 left-3 text-gray-400" />
            <input
              type="text"
              name="item"
              value={formData.item}
              onChange={handleChange}
              className="w-full pl-10 pr-3 border border-gray-200 rounded-lg p-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter item"
            />
          </div>

          {/* Amount */}
          <div className="relative">
            <FaRupeeSign className="absolute top-3 left-3 text-gray-400" />
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              className="w-full pl-10 pr-3 border border-gray-200 rounded-lg p-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter amount"
            />
          </div>

          {/* Date */}
          <div className="relative">
            <FaCalendarAlt className="absolute top-3 left-3 text-gray-400" />
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full pl-10 pr-3 border border-gray-200 rounded-lg p-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end mt-6 sm:mt-8 space-x-3 sm:space-x-4">
          <button
            onClick={onClose}
            className="cursor-pointer bg-gray-200 text-gray-700 py-1.5 sm:py-2 px-4 sm:px-5 rounded-lg hover:bg-gray-300 transition text-sm sm:text-base"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="cursor-pointer bg-gradient-to-r from-blue-500 to-purple-600 text-white py-1.5 sm:py-2 px-5 sm:px-6 rounded-lg shadow-md hover:opacity-90 transition text-sm sm:text-base"
          >
            {expense ? "Update" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddExpenseModal;
