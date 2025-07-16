import React from "react";
import useAuth from "../../hooks/useAuth";
import { LogOut } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Loading from "../shared/Loading";

const fetchMealsCount = async (email) => {
  const res = await axios.get(`https://hostelease-server.vercel.app/admin/meals-count?email=${email}`);
  return res.data.count;
};

const AdminProfile = () => {
  const { user, logOut } = useAuth();
  const { data: mealsCount = 0, isLoading } = useQuery({
    queryKey: ["mealsCount", user?.email],
    queryFn: () => fetchMealsCount(user?.email),
    enabled: !!user?.email
  });

  const handleLogout = () => {
    logOut().catch((err) => console.error(err));
  };

  return (
    <div className="max-w-6xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg flex flex-col md:flex-row items-center gap-8 transition duration-300">
      <div className="flex-shrink-0">
        <img
          src={user?.photoURL}
          alt="Admin"
          className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-[var(--gold-crayola)] shadow"
        />
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:gap-12 flex-1 text-center md:text-left">
        <div>
          <h2 className="text-2xl font-bold">{user?.displayName}</h2>
          <p className="text-gray-600 dark:text-gray-300">{user?.email}</p>
        </div>
        <div className="md:border-l md:border-gray-500 md:pl-12 mt-4 md:mt-0">
          <h3 className="text-xl font-semibold mb-1">Meals Managed</h3>
          {isLoading ? (
            <Loading></Loading>
          ) : (
            <p className="text-3xl font-extrabold text-center text-[var(--gold-crayola)]">{mealsCount}</p>
          )}
        </div>
      </div>

      <div className="mt-6 md:mt-0 md:ml-auto">
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 bg-[var(--gold-crayola)] text-[var(--smoky-black-1)] px-6 py-2 rounded-md font-semibold hover:scale-[1.03] transition cursor-pointer"
        >
          <LogOut size={20} /> Logout
        </button>
      </div>
    </div>
  );
};

export default AdminProfile;