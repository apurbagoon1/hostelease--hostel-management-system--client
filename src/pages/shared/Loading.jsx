import React from "react";
import logo from "../../assets/logo.png"; 
import { FaSpinner } from "react-icons/fa";

const Loading = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[var(--smoky-black-1)] text-[var(--gold-crayola)]">
      <img src={logo} alt="Logo" className="w-20 mb-6 animate-pulse" />
      <FaSpinner className="text-4xl animate-spin mb-4" />
      <p className="text-lg tracking-wider">Loading, please wait...</p>
    </div>
  );
};

export default Loading;
