import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useLocation } from "react-router";
import useAuth from "../../hooks/useAuth";
import SocialLogin from "./SocialLogin";
import Swal from "sweetalert2";
import axios from "axios";
import axiosSecure from "../../utils/axiosSecure"; // ✅ interceptor
import { Eye, EyeOff } from "lucide-react";

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { signIn } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";
  const [loginError, setLoginError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = (data) => {
    setLoginError("");
    signIn(data.email, data.password)
      .then(result => {
        const email = result.user.email;

        return axios.post("https://hostelease-server.vercel.app/jwt", { email }, { withCredentials: true })
          .then(() => {
            console.log("JWT cookie set");

            Swal.fire({
              icon: 'success',
              title: 'Login Successful!',
              text: 'Welcome back to HostelEase',
              timer: 1500,
              showConfirmButton: false
            });

            axiosSecure.get(`/users/${email}`)
              .then(res => {
                const isAdmin = res.data?.role === "admin";
                setTimeout(() => {
                  if (isAdmin) {
                    navigate("/admin", { replace: true });
                  } else {
                    navigate(from, { replace: true });
                  }
                }, 1600);
              })
              .catch(err => {
                console.error("Error fetching user role:", err);
                setTimeout(() => navigate(from, { replace: true }), 1600);
              });
          });
      })
      .catch(error => {
        console.error(error);
        if (error.code === "auth/user-not-found") {
          setLoginError("No account found with this email.");
        } else if (error.code === "auth/wrong-password") {
          setLoginError("Incorrect password. Please try again.");
        } else if (error.code === "auth/invalid-email") {
          setLoginError("Please enter a valid email address.");
        } else if (error.code === "auth/too-many-requests") {
          setLoginError("Too many failed attempts. Please try again later.");
        } else {
          setLoginError("Something went wrong. Please try again.");
        }
      });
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

        <div className="relative">
          <input
            {...register("password", { required: "Password is required" })}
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

        <div className="flex justify-end text-sm -mt-2">
          <Link to="/forgot-password" className="text-[var(--gold-crayola)] hover:underline">
            Forgot password?
          </Link>
        </div>

        {loginError && (
          <p className="text-red-500 text-center text-sm">{loginError}</p>
        )}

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

        <div className="flex justify-center items-center gap-2">
          <span className="separator"></span>OR<span className="separator"></span>
        </div>
      </form>
      <SocialLogin />
    </div>
  );
};

export default Login;
