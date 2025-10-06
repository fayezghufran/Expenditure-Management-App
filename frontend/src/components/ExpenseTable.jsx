import React, { useState, useEffect } from "react";
import { RiDeleteBinLine, RiEditBoxLine } from "react-icons/ri";
import ConfirmDeleteModal from "./ConfirmDeleteModal";
import AddExpenseModal from "./AddExpenseModal";
import { toast } from "react-toastify";
import Loader from "./Loader";

const ExpenseTable = ({ expenses, onDelete, onUpdate, isLoading  }) => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [expenseToDelete, setExpenseToDelete] = useState(null);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [expenseToEdit, setExpenseToEdit] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const [loggedUser, setLoggedUser] = useState(null);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) setLoggedUser(savedUser.name.toLowerCase());
  }, []);

  if (isLoading) {
    return <Loader />;
  }

  const sortedExpenses = [...expenses].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentExpenses = sortedExpenses.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  const totalPages = Math.ceil(sortedExpenses.length / itemsPerPage);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs sm:text-sm md:text-base">
        <thead className="bg-gray-200 text-gray-700">
          <tr>
            <th className="px-2 sm:px-4 py-2">Name</th>
            <th className="px-2 sm:px-4 py-2">Item</th>
            <th className="px-2 sm:px-4 py-2">Amt</th>
            <th className="px-2 sm:px-4 py-2">Date</th>
            <th className="px-2 sm:px-4 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {currentExpenses.map((expense) => {
            const isOwner =
              loggedUser && expense.name.toLowerCase() === loggedUser;
            return (
              <tr key={expense.id} className="border-b hover:bg-gray-50">
                <td className="px-2 sm:px-4 py-2 text-center border-b">
                  {expense.name}
                </td>
                <td className="px-2 sm:px-4 py-2 text-center border-b">
                  {expense.item}
                </td>
                <td className="px-2 sm:px-4 py-2 text-center border-b font-semibold text-green-600">
                  ₹{expense.amount}
                </td>
                <td className="px-2 sm:px-4 py-2 text-center border-b">
                  {expense.date.split("-").reverse().join("-")}
                </td>
                <td className="px-2 sm:px-4 py-2 text-center border-b">
                  <div className="flex justify-center gap-3">
                    {/* Edit Button */}
                    <button
                      className={`bg-blue-100 p-2 rounded-full transition ${
                        isOwner
                          ? "hover:bg-blue-200"
                          : "opacity-50 cursor-not-allowed"
                      }`}
                      onClick={() => {
                        if (!isOwner) return;
                        setExpenseToEdit(expense);
                        setIsEditModalOpen(true);
                      }}
                      disabled={!isOwner}
                    >
                      <RiEditBoxLine
                        className={`text-blue-600 text-sm sm:text-base ${
                          !isOwner ? "opacity-50" : ""
                        }`}
                      />
                    </button>

                    {/* Delete Button */}
                    <button
                      className={`bg-red-100 p-2 rounded-full transition ${
                        isOwner
                          ? "hover:bg-red-200"
                          : "opacity-50 cursor-not-allowed"
                      }`}
                      onClick={() => {
                        if (!isOwner) return;
                        setExpenseToDelete(expense);
                        setIsDeleteModalOpen(true);
                      }}
                      disabled={!isOwner}
                    >
                      <RiDeleteBinLine
                        className={`text-red-600 text-sm sm:text-base ${
                          !isOwner ? "opacity-50" : ""
                        }`}
                      />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <div className="flex justify-center items-center mt-4 gap-1 sm:gap-2">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
          className="px-2 py-1 sm:px-3 sm:py-1 text-xs sm:text-sm bg-gray-200 rounded disabled:opacity-50 cursor-pointer"
        >
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-2 py-1 sm:px-3 sm:py-1 text-xs sm:text-sm rounded cursor-pointer ${
              currentPage === i + 1
                ? "bg-blue-500 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
          className="px-2 py-1 sm:px-3 sm:py-1 text-xs sm:text-sm bg-gray-200 rounded disabled:opacity-50 cursor-pointer"
        >
          Next
        </button>
      </div>

      {/* Confirm Delete Modal */}
      {expenseToDelete && (
        <ConfirmDeleteModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={() => {
            onDelete(expenseToDelete.id);
            toast.success("Deleted successfully")
            setIsDeleteModalOpen(false);
          }}
        />
      )}

      {/* Edit/Add Expense Modal */}
      <AddExpenseModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={(updatedExpense) => {
          onUpdate(expenseToEdit.id, updatedExpense);
          toast.success("Updated successfully")
          setIsEditModalOpen(false);
        }}
        expense={expenseToEdit}
      />
    </div>
  );
};

export default ExpenseTable;
