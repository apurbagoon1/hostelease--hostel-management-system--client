import React, { useState, useEffect } from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { Check, Search } from "lucide-react";
import Swal from "sweetalert2";
import Loading from "../shared/Loading";

const fetchRequests = async (search) => {
  const res = await axios.get(`http://localhost:5000/meal-requests?search=${search}`);
  return res.data;
};

const ServeMeals = () => {
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // debounce
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, 300); // wait 300ms

    return () => clearTimeout(handler);
  }, [searchInput]);

  const { data: requests = [], isLoading, refetch } = useQuery({
    queryKey: ["mealRequests", debouncedSearch],
    queryFn: () => fetchRequests(debouncedSearch),
  });

  const handleServe = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/meal-requests/${id}/serve`);
      refetch();
      Swal.fire({
        icon: "success",
        title: "Meal marked as delivered",
        showConfirmButton: false,
        timer: 1500,
      });
    } catch (err) {
      console.error("Failed to serve meal:", err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-center mb-10 text-[var(--gold-crayola)]">
        Serve Meals
      </h2>

      <div className="flex justify-center mb-6 gap-3">
        <input
          type="text"
          placeholder="Search by name or email"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="px-4 py-2 rounded border w-72 dark:bg-gray-800 dark:border-gray-600"
        />
        <div className="flex items-center gap-2 text-[var(--gold-crayola)]">
          <Search size={18} /> Searching...
        </div>
      </div>

      {isLoading ? (
        <Loading />
      ) : requests.length === 0 ? (
        <p className="text-center text-gray-400">No requests found.</p>
      ) : (
        <div className="overflow-x-auto rounded-md">
          <table className="min-w-full border border-gray-500/50 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-center">
            <thead>
              <tr className="bg-[var(--gold-crayola)] text-[var(--smoky-black-1)]">
                <th className="py-3 px-4">Meal</th>
                <th className="py-3 px-4">User Email</th>
                <th className="py-3 px-4">User Name</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req._id} className="border-b border-gray-500/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                  <td className="py-3 px-4">{req.mealTitle}</td>
                  <td className="py-3 px-4">{req.userEmail}</td>
                  <td className="py-3 px-4">{req.userName}</td>
                  <td className="py-3 px-4 capitalize">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium
                      ${req.status === "delivered" ? "bg-green-200 text-green-800" : "bg-yellow-200 text-yellow-800"}`}>
                      {req.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {req.status !== "delivered" && (
                      <button
                        onClick={() => handleServe(req._id)}
                        className="flex items-center justify-center gap-1 bg-green-500 hover:bg-green-600 text-white px-4 py-1.5 rounded transition"
                      >
                        <Check size={16} /> Serve
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ServeMeals;
