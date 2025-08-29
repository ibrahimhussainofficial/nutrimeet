import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { assets } from "../assets/assets_frontend/assets";
import { useDispatch, useSelector } from "react-redux";
import { signOut } from "firebase/auth";
import { auth } from "../config/firebase";
import { clearToken } from "../redux/slices/authSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showMenu, setShowMenu] = useState(false);
  const token = useSelector((state) => state.auth.token);

  const handleLogout = async () => {
  try {
    await signOut(auth);
    dispatch(clearToken());
    navigate("/"); 
  } catch (error) {
    console.error("Logout error:", error.message);
  }
};

  return (
    <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400">
      <div className="w-32">
        <Link to={"/"}>
          <img src={assets.nutrimeet_logo} alt="logo" />
        </Link>
      </div>
      <ul className="hidden md:flex items-start gap-5 font-medium">
        <NavLink to={"/"}>
          <li className="py-1">Home</li>
          <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
        </NavLink>
        <NavLink to={"/dietitians"}>
          <li className="py-1">All Dietitians</li>
          <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
        </NavLink>
        <NavLink to={"/about"}>
          <li className="py-1">About</li>
          <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
        </NavLink>
        <NavLink to={"/contact"}>
          <li className="py-1">Contact</li>
          <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
        </NavLink>
      </ul>
      <div className="flex items-center gap-4">
        {token ? (
  <div className="flex items-center gap-2 cursor-pointer group relative">
    <img
      className="w-8 rounded-full"
      src={assets.profile_pic}
      alt="profile picture"
    />
    <img
      className="w-2.5"
      src={assets.dropdown_icon}
      alt="dropdown icon"
    />
    <div className="absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block">
      <div className="min-w-45 bg-stone-100 rounded flex flex-col gap-4 p-4">
        <p
          onClick={() => navigate("/my-profile")}
          className="hover:text-black cursor-pointer"
        >
          My Profile
        </p>
        <p
          onClick={() => navigate("/my-appointments")}
          className="hover:text-black cursor-pointer"
        >
          My Appointments
        </p>
        <p
          onClick={() => {
            handleLogout()
          }}
          className="hover:text-black cursor-pointer"
        >
          Logout
        </p>
      </div>
    </div>
  </div>
) : (
  <div className="flex gap-2">
    {/* Desktop buttons */}
    <button
      onClick={() => navigate("/dietitian/signup")}
      className="bg-primary text-white px-7 py-2 rounded-full font-light cursor-pointer hidden lg:block"
    >
      Dietitian Join
    </button>
    <button
      onClick={() => navigate("/patient/signup")}
      className="bg-primary text-white px-7 py-2 rounded-full font-light cursor-pointer hidden md:block"
    >
      Create account
    </button>
  </div>
)}

        <img
          onClick={() => setShowMenu(true)}
          className="w-6 md:hidden"
          src={assets.menu_icon}
          alt="menu icon"
        />
        {/* ------------------ Mobile Menu ----------------- */}
        <div
          className={` ${
            showMenu ? "fixed w-full" : "h-0 w-0"
          } md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}
        >
          <div className="flex items-center justify-between px-5 py-6">
            <Link to={"/"}>
              <img className="w-36" src={assets.nutrimeet_logo} alt="logo" />
            </Link>
            <img
              className="w-7"
              onClick={() => setShowMenu(false)}
              src={assets.cross_icon}
              alt="cross icon"
            />
          </div>
          <ul className="flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium">
            <NavLink onClick={() => setShowMenu(false)} to={"/"}>
              <p className="px-4 py-2 rounded inline-block">Home</p>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to={"/dietitians"}>
              <p className="px-4 py-2 rounded inline-block">All Dietitians</p>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to={"/about"}>
              <p className="px-4 py-2 rounded inline-block">About</p>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to={"/contact"}>
              <p className="px-4 py-2 rounded inline-block">Contact</p>
            </NavLink>

            {/* Mobile-only buttons */}
  {!token && (
    <div className="flex flex-col gap-3 mt-4 w-full">
      <button
        onClick={() => {
          setShowMenu(false);
          navigate("/dietitian/signup");
        }}
        className="bg-primary text-white px-7 py-2 rounded-full font-light w-full"
      >
        Dietitian Join
      </button>
      <button
        onClick={() => {
          setShowMenu(false);
          navigate("/patient/signup");
        }}
        className="bg-primary text-white px-7 py-2 rounded-full font-light w-full"
      >
        Create Account
      </button>
    </div>
  )}

          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
