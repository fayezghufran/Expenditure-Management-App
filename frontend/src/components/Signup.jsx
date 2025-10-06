import React, { useState } from "react";
import { FiUser } from "react-icons/fi";
import { MdLockOutline, MdOutlineMailOutline } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import ButtonLoader from "./ButtonLoader";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async () => {
    setLoading(true); // ✅ Start loader
    try {
      const res = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      if (res.ok) {
        toast.success("Signup successful! Please login.");
        navigate("/");
      } else {
        toast.error("Email already registered!");
      }
    } catch (err) {
      toast.error("Something went wrong. Please try again later.");
      console.error(err);
    } finally {
      setLoading(false); // ✅ Stop loader
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
      <div className="bg-white p-6 rounded-lg shadow-md w-80">
        <h2 className="text-2xl font-semibold text-center mb-4">Sign Up</h2>

        {/* Name */}
        <div className="relative">
          <FiUser className="absolute top-3 left-3 text-gray-400" />
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mb-3 w-full pl-10 pr-3 border border-gray-200 rounded-lg p-2 text-sm sm:text-base bg-gray-100 text-gray-600"
          />
        </div>

        {/* Email */}
        <div className="relative">
          <MdOutlineMailOutline className="absolute top-3 left-3 text-gray-400" />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mb-3 w-full pl-10 pr-3 border border-gray-200 rounded-lg p-2 text-sm sm:text-base bg-gray-100 text-gray-600"
          />
        </div>

        {/* Password */}
        <div className="relative">
          <MdLockOutline className="absolute top-3 left-3 text-gray-400" />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mb-3 w-full pl-10 pr-3 border border-gray-200 rounded-lg p-2 text-sm sm:text-base bg-gray-100 text-gray-600"
          />
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSignup}
          disabled={loading}
          className={`w-full flex justify-center items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-1.5 sm:py-2 px-5 sm:px-6 rounded-lg hover:opacity-90 transition text-sm sm:text-base ${
            loading ? "cursor-not-allowed opacity-70" : "cursor-pointer"
          }`}
        >
          {loading ? (
            <>
              <ButtonLoader />
              <span className="ml-1">Please wait...</span>
            </>
          ) : (
            "Signup"
          )}
        </button>

        <p className="text-sm text-center mt-3">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/")}
            className="text-blue-500 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
