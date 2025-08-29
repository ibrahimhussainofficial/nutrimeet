import React from "react";
import { assets } from "../assets/assets_frontend/assets";
import { useNavigate } from "react-router";
import { signOut } from "firebase/auth";
import { auth } from "../config/firebase";
import { clearUser, clearToken } from "../redux/slices/authSlice";
import { useDispatch } from "react-redux";

const DietitianNavbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch(clearUser());
      dispatch(clearToken());
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error.message);
    }
  };

  return (
    <div className="flex justify-between items-center px-4 sm:px-10 py-3 border-b border-gray-300 bg-white">
      <div className="flex items-center ga-2 text-xs">
        <img
          className="w-28 sm:w-40 cursor-pointer"
          src={assets.nutrimeet_logo}
          alt="logo"
          onClick={() => navigate("/dietitian-dashboard")}
        />
        <p className="border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600">
          Dietitian
        </p>
      </div>
      <button
        onClick={handleLogout}
        className="bg-primary text-white text-sm px-4 sm:px-10 py-2 rounded-full cursor-pointer"
      >
        Logout
      </button>
    </div>
  );
};

export default DietitianNavbar;
