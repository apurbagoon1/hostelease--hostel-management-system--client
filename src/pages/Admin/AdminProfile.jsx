import React, { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";
import axios from "axios";
import { LogOut } from "lucide-react";

const AdminProfile = () => {
  const { user, logOut } = useAuth();
  const [mealsCount, setMealsCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.email) {
      setLoading(true);
      axios.get(`http://localhost:5000/admin/meals-count?email=${user?.email}`)
        .then(res => {
          setMealsCount(res.data.count || 0);
          setLoading(false);
        })
        .catch(() => {
          setMealsCount(0);
          setLoading(false);
        });
    }
  }, [user?.email]);

  const handleLogout = () => {
    logOut().catch((err) => console.error(err));
  };

  return (
    <div className="max-w-6xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg flex flex-col md:flex-row items-center gap-8 transition duration-300">

      {/* Profile Photo */}
      <div className="flex-shrink-0">
        <img 
          src={user?.photoURL} 
          alt="Admin" 
          className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-[var(--gold-crayola)] shadow" 
        />
      </div>

      {/* Profile Info and Meals */}
      <div className="flex flex-col md:flex-row md:items-center md:gap-12 flex-1 text-center md:text-left">

        {/* Name & Email */}
        <div>
          <h2 className="text-2xl font-bold">{user?.displayName}</h2>
          <p className="text-gray-600 dark:text-gray-300">{user?.email}</p>
        </div>

        {/* Meals Managed Count */}
        <div className="md:border-l md:border-gray-500 md:pl-12 mt-4 md:mt-0">
          <h3 className="text-xl font-semibold mb-1">Meals Managed</h3>
          {loading ? (
            <p className="text-gray-400">Loading...</p>
          ) : (
            <p className="text-3xl font-extrabold text-center text-[var(--gold-crayola)]">{mealsCount}</p>
          )}
        </div>
      </div>

      {/* Logout Button */}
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
