import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router";
import {
  UserCog, Star, Utensils, Menu,
  BadgeDollarSign, Home
} from "lucide-react";
import logo from "../assets/logo.png";

const UserLayout = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-gray-200">
      {/* Sidebar */}
      <div className={`flex flex-col justify-between bg-gray-800 w-64 p-5 space-y-6 absolute lg:relative z-10 transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>

        <div>
          {/* Logo */}
          <div className="flex flex-col items-center space-y-2 mb-6">
            <img src={logo} alt="Logo" className="w-14 h-14 object-contain" />
            <h1 className="text-xl font-bold tracking-wide">HostelEase</h1>
            <p className="text-sm text-gray-400">User Dashboard</p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-col space-y-2">
            <NavLink to="/dashboard" end className={({ isActive }) =>
              `flex items-center gap-3 py-2 px-3 rounded hover:bg-gray-700 transition ${isActive ? "bg-gray-700" : ""}`
            }>
              <UserCog size={20} />My Profile
            </NavLink>
            <NavLink to="/dashboard/requested-meals" className={({ isActive }) =>
              `flex items-center gap-3 py-2 px-3 rounded hover:bg-gray-700 transition ${isActive ? "bg-gray-700" : ""}`
            }>
              <Utensils size={20} /> Requested Meals
            </NavLink>
            <NavLink to="/dashboard/my-reviews" className={({ isActive }) =>
              `flex items-center gap-3 py-2 px-3 rounded hover:bg-gray-700 transition ${isActive ? "bg-gray-700" : ""}`
            }>
              <Star size={20} /> My Reviews
            </NavLink>
            <NavLink to="/dashboard/payment-history" className={({ isActive }) =>
              `flex items-center gap-3 py-2 px-3 rounded hover:bg-gray-700 transition ${isActive ? "bg-gray-700" : ""}`
            }>
              <BadgeDollarSign size={20} /> Payment History
            </NavLink>
          </div>
        </div>

        {/* Back to Homepage */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-3 py-2 px-3 rounded bg-gray-700 hover:bg-gray-600 transition text-gray-200"
        >
          <Home size={20} /> Back to Home
        </button>
      </div>

      {/* Hamburger for mobile */}
      <button
        onClick={() => setOpen(!open)}
        className="absolute top-4 left-4 lg:hidden z-20 p-2 rounded bg-gray-800 text-gray-200 focus:outline-none"
      >
        <Menu size={24} />
      </button>

      <div className="flex-1 p-6 lg:p-10 transition-all duration-300">
        <Outlet />
      </div>
    </div>
  );
};

export default UserLayout;
