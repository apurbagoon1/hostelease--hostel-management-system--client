import React from 'react';
import useAuth from '../../hooks/useAuth';
import { FcGoogle } from 'react-icons/fc';
import axios from 'axios';
import axiosSecure from '../../utils/axiosSecure';
import { useNavigate, useLocation } from 'react-router';
import Swal from 'sweetalert2';

const SocialLogin = () => {
  const { signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleGoogleSignIn = () => {
    signInWithGoogle()
      .then(result => {
        const loggedUser = result.user;
        console.log(loggedUser);

        axios.post('https://hostelease-server.vercel.app/jwt', { email: loggedUser.email }, { withCredentials: true })
          .then(() => {
            return axiosSecure.get(`/users/${loggedUser.email}`);
          })
          .then(res => {
            Swal.fire({
              icon: 'success',
              title: 'Login Successful!',
              text: `Welcome back, ${loggedUser.displayName || 'User'}`,
              timer: 1500,
              showConfirmButton: false
            });

            setTimeout(() => {
              if (res.data?.role === 'admin') {
                navigate('/admin', { replace: true });
              } else {
                navigate(from, { replace: true });
              }
            }, 1600);
          })
          .catch(err => {
            console.error("Error fetching user role:", err);
            setTimeout(() => navigate(from, { replace: true }), 1600);
          });
      })
      .catch(error => {
        console.error(error);
        Swal.fire({
          icon: 'error',
          title: 'Login Failed',
          text: error.message
        });
      });
  };

  return (
    <div>
      <button
        onClick={handleGoogleSignIn}
        className="w-full mt-2 border border-gray-300 font-medium text-[var(--gold-crayola)] py-2 rounded flex items-center justify-center transition hover:bg-[var(--gold-crayola)] hover:text-black cursor-pointer"
      >
        <FcGoogle />
        <span className="ml-2">Continue with Google</span>
      </button>
    </div>
  );
};

export default SocialLogin;
