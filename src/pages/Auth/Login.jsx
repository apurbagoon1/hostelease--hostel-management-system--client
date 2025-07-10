import React from "react";
import { useForm } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router";
import SocialLogin from "./SocialLogin";

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log("Login data:", data);
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <h2 className="text-2xl font-bold mb-2">Welcome Back</h2>
        <p className="text-sm text-gray-500 mb-4">Login with HostelEase</p>

        <div>
          <input
            {...register("email", { required: "Email is required" })}
            type="email"
            placeholder="Email"
            className="w-full border border-gray-300 px-4 py-2 rounded focus:border-[var(--gold-crayola)] focus:outline-none"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <input
            {...register("password", { required: "Password is required" })}
            type="password"
            placeholder="Password"
            className="w-full border border-gray-300 px-4 py-2 rounded focus:border-[var(--gold-crayola)] focus:outline-none"
          />
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
        </div>

        <div className="flex justify-end text-sm -mt-2">
          <Link to="/forgot-password" className="text-[var(--gold-crayola)] hover:underline">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          className="w-full border border-[var(--gold-crayola)] bg-[var(--gold-crayola)] text-[var(--smoky-black-1)] py-2 rounded uppercase font-semibold tracking-wide hover:bg-base-100 hover:text-[var(--gold-crayola)] transition cursor-pointer"
        >
          Login
        </button>

        <p className="text-sm text-center mt-2">
          Don’t have an account?{" "}
          <Link to="/register" className="text-[var(--gold-crayola)] hover:underline">Register</Link>
        </p>

        <div className="flex justify-center items-center gap-2"><span className="separator"></span>OR<span className="separator"></span>
        </div>
      </form>
      <SocialLogin></SocialLogin>
    </div>
  );
};

export default Login;
