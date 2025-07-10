import React from "react";
import logo from "../../src/assets/logo.png";
import { Link, Outlet } from "react-router";
import Lottie from "lottie-react";
import authAnimation from "../../src/assets/Animations/Auth.json";

const AuthLayout = () => {
  return (
    <div className="min-h-screen max-w-7xl mx-auto bg-base-200 rounded-xl flex">
      {/* Forms */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8">
        <img src={logo} alt="Logo" className="w-20 md:w-24 mb-8" />
        <div className="w-full max-w-md">
          <Outlet />

          <div className="mt-4 flex justify-center">
            <Link
              to="/"
              className="text-sm opacity-70 hover:text-[var(--gold-crayola)] transition"
            >
              Stay Logged Out!
            </Link>
          </div>

        </div>
      </div>

      {/* Lottie Animation */}
      <div className="hidden md:flex w-1/2 rounded-r-xl bg-[#e4c59070] justify-center items-center">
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
