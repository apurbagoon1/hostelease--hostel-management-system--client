import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router";
import useAuth from "../../hooks/useAuth";
import SocialLogin from "./SocialLogin";
import { updateProfile } from "firebase/auth";
import Swal from "sweetalert2";
import axios from "axios";
import axiosSecure from "../../utils/axiosSecure";
import { Eye, EyeOff } from "lucide-react";

const Register = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const { createUser } = useAuth();

  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const onSubmit = (data) => {
    createUser(data.email, data.password)
      .then((result) => {
        const loggedUser = result.user;

        return updateProfile(loggedUser, {
          displayName: data.name,
          photoURL: data.photoUrl
        });
      })
      .then(() => {
        const newUser = {
          name: data.name,
          email: data.email,
          photoURL: data.photoUrl,
          badge: "Bronze",
          role: "user"
        };

        return fetch("https://hostelease-server.vercel.app/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newUser)
        });
      })
      .then(res => res.json())
      .then(() => {
        return axios.post("https://hostelease-server.vercel.app/jwt", { email: data.email }, { withCredentials: true });
      })
      .then(() => {
        return axiosSecure.get(`/users/${data.email}`);
      })
      .then(res => {
        Swal.fire({
          icon: "success",
          title: "Registration Successful!",
          text: "Welcome to HostelEase",
          timer: 2000,
          showConfirmButton: false
        });

        setTimeout(() => {
          if (res.data?.role === "admin") {
            navigate("/admin", { replace: true });
          } else {
            navigate(from, { replace: true });
          }
        }, 2100);
      })
      .catch((error) => {
        console.error("Error:", error);
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: error.message
        });
      });
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <h2 className="text-2xl font-bold mb-2">Create an Account</h2>
        <p className="text-sm text-gray-500 mb-4">Register with HostelEase</p>

        {/* Name */}
        <div>
          <input
            {...register("name", {
              required: "Name is required",
              pattern: {
                value: /^[A-Za-z\s]+$/,
                message: "Name can only contain letters and spaces"
              }
            })}
            type="text"
            placeholder="Name"
            className="w-full border border-gray-300 px-4 py-2 rounded focus:border-[var(--gold-crayola)] focus:outline-none"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>

        {/* Email */}
        <div>
          <input
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Enter a valid email"
              }
            })}
            type="email"
            placeholder="Email"
            className="w-full border border-gray-300 px-4 py-2 rounded focus:border-[var(--gold-crayola)] focus:outline-none"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

        {/* Photo URL */}
        <div>
          <input
            {...register("photoUrl", {
              required: "Photo URL is required",
              pattern: {
                value: /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp))$/i,
                message: "Enter a valid image URL"
              }
            })}
            type="text"
            placeholder="Photo URL"
            className="w-full border border-gray-300 px-4 py-2 rounded focus:border-[var(--gold-crayola)] focus:outline-none"
          />
          {errors.photoUrl && <p className="text-red-500 text-sm mt-1">{errors.photoUrl.message}</p>}
        </div>

        {/* Password */}
        <div className="relative">
          <input
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "Password must be at least 6 characters" },
              pattern: { value: /^(?=.*[A-Z])(?=.*\d).{6,}$/, message: "Must include at least one uppercase letter and one number" }
            })}
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full border border-gray-300 px-4 py-2 rounded focus:border-[var(--gold-crayola)] focus:outline-none"
          />
          <div
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-[var(--gold-crayola)] transition"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </div>
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
        </div>

        {/* Confirm Password */}
        <div className="relative mt-4">
          <input
            {...register("confirmPassword", {
              required: "Confirm Password is required",
              validate: value => value === watch("password") || "Passwords do not match"
            })}
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm Password"
            className="w-full border border-gray-300 px-4 py-2 rounded focus:border-[var(--gold-crayola)] focus:outline-none"
          />
          <div
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-[var(--gold-crayola)] transition"
          >
            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </div>
          {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full border border-[var(--gold-crayola)] bg-[var(--gold-crayola)] text-[var(--smoky-black-1)] py-2 rounded uppercase font-semibold tracking-wide hover:bg-base-100 hover:text-[var(--gold-crayola)] transition cursor-pointer"
        >
          Register
        </button>

        <p className="text-sm text-center mt-2">
          Already have an account?{" "}
          <Link to="/login" className="text-[var(--gold-crayola)] hover:underline">Login</Link>
        </p>

        <div className="flex justify-center items-center gap-2">
          <span className="separator"></span>OR<span className="separator"></span>
        </div>
      </form>
      <SocialLogin />
    </div>
  );
};

export default Register;
