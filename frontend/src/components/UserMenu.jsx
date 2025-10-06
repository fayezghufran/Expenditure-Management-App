import { useState, useEffect } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const UserMenu = () => {
  const [user, setUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) setUser(savedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Logout successful")
    navigate("/");
  };

  if (!user) return null;

  return (
    <div className="relative inline-block text-left">
      {/* Avatar Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2 focus:outline-none p-1 rounded-full hover:bg-gray-100 transition cursor-pointer"
      >
        <div className="relative w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center shadow-md">
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-blue-500 font-bold text-lg">
            {user.name.charAt(0).toUpperCase()}
          </div>
        </div>
        <span className="hidden sm:block font-medium text-gray-800 truncate max-w-[120px]">
          {user.name}
        </span>
        <IoIosArrowDown
          className={`w-4 h-4 text-gray-600 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="origin-top-right absolute right-0 mt-2 w-64 rounded-lg shadow-lg bg-white ring-1 ring-gray-300 ring-opacity-5 z-50 overflow-hidden animate-fadeIn">
          {/* Avatar & User Info in Row */}
          <div className="flex items-center gap-4 py-4 px-6 border-b border-gray-300">
            <div className="relative w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center shadow-md">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-blue-500 text-lg font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
            </div>
            <div className="flex flex-col">
              <p className="font-semibold text-gray-800">{user.name}</p>
              <p className="text-sm text-gray-500 truncate">{user.email}</p>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-6 py-3 hover:bg-gray-100 text-red-500 font-semibold transition text-sm cursor-pointer"
          >
            <FiLogOut className="text-lg" /> Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
