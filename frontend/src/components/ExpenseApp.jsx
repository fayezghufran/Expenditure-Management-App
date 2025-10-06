import React, { useEffect, useState } from "react";
import { FaUser, FaUserFriends, FaWallet } from "react-icons/fa";
import { GiCash } from "react-icons/gi";
import { MdAdd } from "react-icons/md";
import ExpenseTable from "./ExpenseTable";
import AddExpenseModal from "./AddExpenseModal";
import {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} from "./api";
import UserMenu from "./UserMenu";
import { IoMdSearch } from "react-icons/io";

const ExpenseApp = () => {
  const [expenses, setExpenses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch expenses
  const fetchAll = async () => {
    try {
      const data = await getExpenses();
      setExpenses(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) setCurrentUser(savedUser);
  }, []);

  const handleAddExpense = async (expense) => {
    try {
      await createExpense(expense);
      fetchAll();
      setIsModalOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateExpense = async (id, expense) => {
    try {
      await updateExpense(id, expense);
      fetchAll();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteExpense = async (id) => {
    try {
      await deleteExpense(id);
      fetchAll();
    } catch (err) {
      console.error(err);
    }
  };

  // Filter expenses based on search term
  const filteredExpenses = expenses.filter(
    (exp) =>
      exp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Normalize names to lowercase for uniqueness
  const normalizedExpenses = expenses.map((exp) => ({
    ...exp,
    name: exp.name.toLowerCase(),
  }));

  // Total amount
  const totalAmount = normalizedExpenses.reduce(
    (sum, exp) => sum + Number(exp.amount || 0),
    0
  );

  // Count unique people
  const people = [...new Set(normalizedExpenses.map((exp) => exp.name))];
  const peopleCount = people.length;

  // Per-head amount (numeric)
  const perHead = peopleCount ? totalAmount / peopleCount : 0;

  // Your total contribution (numeric)
  const yourAmount =
    currentUser && currentUser.name
      ? normalizedExpenses
          .filter((exp) => exp.name === currentUser.name.toLowerCase())
          .reduce((sum, exp) => sum + Number(exp.amount || 0), 0)
      : 0;

  // Your dues = perHead - yourAmount
  const yourDues = perHead - yourAmount;

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-row justify-between items-center mb-4">
        <h1 className="flex items-center gap-2 text-2xl sm:text-3xl md:text-4xl font-bold text-center">
          <GiCash className="text-blue-500" />
          <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            {/* Show "EM" on small screens, full name on sm+ */}
            <span className="block sm:hidden">EM</span>
            <span className="hidden sm:block">Expenditure Management</span>
          </span>
        </h1>

        {currentUser && <UserMenu user={currentUser} />}
      </div>

      {/* Overview Section */}
      <div className="bg-slate-100 shadow-lg rounded-t-lg p-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
            <FaWallet className="text-blue-500" />
            Overview
          </h2>

          <div className="flex items-center gap-2">
            <label className="text-xs sm:text-sm md:text-base font-medium">
              Select User:
            </label>
            <select
              value={currentUser ? currentUser.name.toLowerCase() : ""}
              onChange={(e) => {
                const selectedUserName = e.target.value;
                const userObj = { name: selectedUserName, email: "" };
                setCurrentUser(userObj);
              }}
              className="border border-gray-300 rounded-lg py-1.5 sm:py-2 px-3 sm:px-3 text-xs sm:text-sm sm:w-auto cursor-pointer truncate"
            >
              {[...new Set(expenses.map((exp) => exp.name.toLowerCase()))].map(
                (name) => {
                  const displayName =
                    name.charAt(0).toUpperCase() + name.slice(1);
                  return (
                    <option
                      key={name}
                      value={name}
                      className="text-gray-700 text-sm sm:text-base break-words"
                    >
                      {displayName}
                    </option>
                  );
                }
              )}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-3 md:p-5 rounded-lg shadow">
            <h3 className="text-sm md:text-base font-medium">Total Amount</h3>
            <p className="text-lg md:text-2xl font-bold mt-2">₹{totalAmount}</p>
          </div>

          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-3 md:p-6 rounded-lg shadow">
            <h3 className="text-sm md:text-base font-medium">
              Per Head Amount
            </h3>
            <p className="text-lg md:text-2xl font-bold mt-2">
              ₹{perHead.toFixed(2)}
            </p>
          </div>

          <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white p-3 md:p-6 rounded-lg shadow">
            <h3 className="text-sm md:text-base font-medium">
              Amount ( {currentUser?.name} )
            </h3>
            <p className="text-lg md:text-2xl font-bold mt-2">
              ₹{yourAmount.toFixed(2)}
            </p>
          </div>

          <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-3 md:p-6 rounded-lg shadow">
            <h3 className="text-sm md:text-base font-medium">
              Dues ( {currentUser?.name} )
            </h3>
            <p className="text-lg md:text-2xl font-bold mt-2">
              ₹{Math.abs(yourDues).toFixed(2)}
              {yourDues < 0 && (
                <span className="text-sm font-normal text-gray-100 italic ml-1">
                  (You will receive)
                </span>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Expense List Section */}
      <div className="bg-white shadow-lg rounded-b-lg p-4">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
          <h2 className="text-lg sm:text-2xl font-bold flex items-center gap-2 text-gray-800 w-full sm:w-auto mb-4 sm:mb-0">
            <FaUserFriends className="text-purple-500" /> Expenditure List
          </h2>

          <div className="flex w-full sm:w-auto justify-between sm:justify-end items-center gap-4">
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                name="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-1 sm:py-1.5 text-sm sm:text-base rounded-lg border border-gray-300 bg-gray-50 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition"
                placeholder="Search by name or item…"
              />
              <IoMdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1 sm:gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-1.5 sm:py-2 px-3 sm:px-4 rounded-lg shadow hover:opacity-90 transition text-xs sm:text-sm cursor-pointer"
            >
              <MdAdd className="text-sm sm:text-base" /> Add
            </button>
          </div>
        </div>

        <ExpenseTable
          expenses={filteredExpenses}
          onDelete={handleDeleteExpense}
          onUpdate={handleUpdateExpense}
          isLoading={loading}
        />
      </div>

      <AddExpenseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddExpense}
      />
    </div>
  );
};

export default ExpenseApp;
