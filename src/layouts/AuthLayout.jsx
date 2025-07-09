import React from "react";
import logo from "../../src/assets/logo.png";
import { Outlet } from "react-router";
import Lottie from "lottie-react";
import authAnimation from "../../src/assets/Animations/Auth.json";

const AuthLayout = () => {
  return (
    <div className="min-h-screen flex">
      {/* Forms */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8">
        <img src={logo} alt="Logo" className="w-32 mb-8" />
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>

      {/* Lottie Animation */}
      <div className="hidden md:flex w-1/2 bg-[#e4c59050] justify-center items-center">
        <Lottie
          animationData={authAnimation}
          loop
          className="max-w-md"
        />
      </div>
    </div>
  );
};

export default AuthLayout;
