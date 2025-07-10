import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router";

const ForgotPassword = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log("Forgot password data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-2xl font-bold mb-2">Forgot Password</h2>
      <p className="text-sm text-gray-500 mb-4">Enter your email and we’ll send you a reset link</p>

      <div>
        <input
          {...register("email", { required: "Email is required" })}
          type="email"
          placeholder="Email"
          className="w-full border border-gray-300 px-4 py-2 rounded focus:border-[var(--gold-crayola)] focus:outline-none"
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
      </div>

      <button
        type="submit"
        className="w-full border border-[var(--gold-crayola)] bg-[var(--gold-crayola)] text-[var(--smoky-black-1)] py-2 rounded uppercase font-semibold tracking-wide hover:bg-base-100 hover:text-[var(--gold-crayola)] transition cursor-pointer"
      >
        Send
      </button>

      <p className="text-sm text-center mt-4">
        Remember your password?{" "}
        <Link to="/login" className="text-[var(--gold-crayola)] hover:underline">Login</Link>
      </p>
    </form>
  );
};

export default ForgotPassword;
