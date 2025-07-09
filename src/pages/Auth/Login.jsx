import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router";

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log("Login data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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

      <div className="flex justify-between text-sm">
        <Link to="/forgot-password" className="text-[var(--gold-crayola)] hover:underline">
          Forgot password?
        </Link>
      </div>

      <button
        type="submit"
        className="w-full bg-[var(--gold-crayola)] text-[var(--smoky-black-1)] py-2 rounded uppercase font-semibold hover:brightness-110 transition"
      >
        Login
      </button>

      <p className="text-sm text-center mt-4">
        Don’t have an account?{" "}
        <Link to="/register" className="text-[var(--gold-crayola)] hover:underline">Register</Link>
      </p>

      <button
        type="button"
        className="w-full mt-4 border border-gray-300 py-2 rounded flex items-center justify-center hover:bg-gray-50 transition"
      >
        <span className="ml-2">Login with Google</span>
      </button>
    </form>
  );
};

export default Login;
