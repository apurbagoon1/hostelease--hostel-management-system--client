import React, { useState } from "react";
import { NavLink, Outlet } from "react-router";
import { 
  UserCog, Users, PlusSquare, List, Star, Utensils, Clock, Menu
} from "lucide-react";
import logo from "../assets/logo.png";

const AdminLayout = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-gray-200">
      
      {/* Sidebar */}
      <div className={`flex flex-col bg-gray-800 w-64 p-5 space-y-6 absolute lg:relative z-10 transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>
        
        {/* Logo */}
        <div className="flex flex-col items-center space-y-2 mb-6">
          <img src={logo} alt="Logo" className="w-14 h-14 object-contain" />
          <h1 className="text-xl font-bold tracking-wide">HostelEase</h1>
          <p className="text-sm text-gray-400">Admin Panel</p>
        </div>

        {/* Nav Links */}
        <div className="flex flex-col space-y-2">
          <NavLink to="/admin" end className={({ isActive }) => 
            `flex items-center gap-3 py-2 px-3 rounded hover:bg-gray-700 transition ${isActive ? "bg-gray-700" : ""}`
          }>
            <UserCog size={20} />Admin Profile
          </NavLink>
          <NavLink to="/admin/manage-users" className={({ isActive }) =>
            `flex items-center gap-3 py-2 px-3 rounded hover:bg-gray-700 transition ${isActive ? "bg-gray-700" : ""}`
          }>
            <Users size={20} /> Manage Users
          </NavLink>
          <NavLink to="/admin/add-meal" className={({ isActive }) =>
            `flex items-center gap-3 py-2 px-3 rounded hover:bg-gray-700 transition ${isActive ? "bg-gray-700" : ""}`
          }>
            <PlusSquare size={20} /> Add Meal
          </NavLink>
          <NavLink to="/admin/all-meals" className={({ isActive }) =>
            `flex items-center gap-3 py-2 px-3 rounded hover:bg-gray-700 transition ${isActive ? "bg-gray-700" : ""}`
          }>
            <List size={20} /> All Meals
          </NavLink>
          <NavLink to="/admin/all-reviews" className={({ isActive }) =>
            `flex items-center gap-3 py-2 px-3 rounded hover:bg-gray-700 transition ${isActive ? "bg-gray-700" : ""}`
          }>
            <Star size={20} /> All Reviews
          </NavLink>
          <NavLink to="/admin/serve-meals" className={({ isActive }) =>
            `flex items-center gap-3 py-2 px-3 rounded hover:bg-gray-700 transition ${isActive ? "bg-gray-700" : ""}`
          }>
            <Utensils size={20} /> Serve Meals
          </NavLink>
          <NavLink to="/admin/upcoming-meals" className={({ isActive }) =>
            `flex items-center gap-3 py-2 px-3 rounded hover:bg-gray-700 transition ${isActive ? "bg-gray-700" : ""}`
          }>
            <Clock size={20} /> Upcoming Meals
          </NavLink>
        </div>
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

export default AdminLayout;
