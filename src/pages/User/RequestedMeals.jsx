import React from "react";
import { useQuery, useQueries, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "../../hooks/useAuth";
import Loading from "../shared/Loading";
import { Trash2 } from "lucide-react";
import Swal from "sweetalert2";
import PaginatedTable from "../shared/PaginatedTable";
import axiosSecure from "../../utils/axiosSecure";

const RequestedMeals = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Get current user's requests
  const { data: requests = [], isLoading: loadingRequests } = useQuery({
    queryKey: ["requestedMeals", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`https://hostelease-server.vercel.app/meal-requests`);
      return res.data.filter(req => req.userEmail === user?.email);
    }
  });

  // Parallel load meals data for each requested meal
  const mealsQueries = useQueries({
    queries: requests.map(req => ({
      queryKey: ["meal", req.mealId],
      queryFn: async () => {
        const res = await axios.get(`https://hostelease-server.vercel.app/meals/${req.mealId}`);
        return res.data;
      },
      enabled: !!req.mealId
    }))
  });

  const cancelRequest = useMutation({
    mutationFn: async (id) => {
      await axiosSecure.delete(`https://hostelease-server.vercel.app/meal-requests/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["requestedMeals"]);
      Swal.fire("Cancelled", "Your meal request has been cancelled.", "success");
    }
  });

  const handleCancel = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This will cancel your meal request.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e4c590",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, cancel it!"
    }).then((result) => {
      if (result.isConfirmed) {
        cancelRequest.mutate(id);
      }
    });
  };

  if (loadingRequests || mealsQueries.some(q => q.isLoading)) return <Loading />;

  return (
    <div className="mt-4">
      <h2 className="text-2xl font-bold mb-6 text-[#d5b277]">My Requested Meals</h2>

      <PaginatedTable
        data={requests}
        columns={["Meal Title", "Likes", "Reviews Count", "Status", "Actions"]}
        renderRow={(req, index) => {
          const mealData = mealsQueries[index]?.data;
          return (
            <tr
              key={req._id}
              className="border-b border-gray-500/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
            >
              <td className="py-3 px-4">{req.mealTitle}</td>
              <td className="py-3 px-4">{mealData?.likes || 0}</td>
              <td className="py-3 px-4">{mealData?.reviews_count || 0}</td>
              <td className="py-3 px-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold
                  ${req.status === "pending" ? "bg-yellow-300 text-black"
                    : req.status === "delivered" ? "bg-green-400 text-black"
                      : "bg-gray-300 text-black"}`}>
                  {req.status}
                </span>
              </td>
              <td className="py-3 px-4">
                <button
                  onClick={() => handleCancel(req._id)}
                  className="p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-700"
                >
                  <Trash2 size={18} className="text-red-600 dark:text-red-300" />
                </button>
              </td>
            </tr>
          );
        }}
        emptyMessage="You have no requested meals yet."
      />
    </div>
  );
};

export default RequestedMeals;
