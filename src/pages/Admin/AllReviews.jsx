import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Swal from "sweetalert2";
import { Eye, Trash2, X } from "lucide-react";
import Loading from "../shared/Loading";

const fetchReviews = async () => {
  const res = await axios.get("http://localhost:5000/reviews");
  return res.data;
};

const fetchMealById = async (id) => {
  const res = await axios.get(`http://localhost:5000/meals/${id}`);
  return res.data;
};

const AllReviews = () => {
  const [selectedMealId, setSelectedMealId] = useState(null);

  const { data: reviews = [], isLoading, refetch } = useQuery({
    queryKey: ["allReviews"],
    queryFn: fetchReviews
  });

  const { data: selectedMeal, isLoading: mealLoading } = useQuery({
    queryKey: ["singleMeal", selectedMealId],
    queryFn: () => fetchMealById(selectedMealId),
    enabled: !!selectedMealId
  });

  const handleDeleteReview = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This review will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!"
    });

    if (!confirm.isConfirmed) return;

    try {
      await axios.delete(`http://localhost:5000/reviews/${id}`);
      refetch();
      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "The review has been deleted.",
        timer: 2000,
        showConfirmButton: false
      });
    } catch (err) {
      console.error("Delete failed:", err);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Failed to delete review. Try again."
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-center mb-10 text-[var(--gold-crayola)]">
        All Reviews
      </h2>

      {isLoading ? (
        <Loading />
      ) : reviews.length === 0 ? (
        <p className="text-center text-gray-400">No reviews found.</p>
      ) : (
        <div className="overflow-x-auto rounded-md">
          <table className="min-w-full border border-gray-500/50 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-center">
            <thead>
              <tr className="bg-[var(--gold-crayola)] text-[var(--smoky-black-1)]">
                <th className="py-3 px-4">Meal Title</th>
                <th className="py-3 px-4">Likes</th>
                <th className="py-3 px-4">Reviewer</th>
                <th className="py-3 px-4">Reviews Count</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map(review => (
                <tr
                  key={review._id}
                  className="border-b border-gray-500/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                  <td className="py-3 px-4">{review.mealTitle}</td>
                  <td className="py-3 px-4">{review.likes || 0}</td>
                  <td className="py-3 px-4">{review.userName}</td>
                  <td className="py-3 px-4">{review.reviews_count || 0}</td>
                  <td className="py-3 px-4 flex justify-center items-center gap-3">
                    <button
                      onClick={() => setSelectedMealId(review.mealId)}
                      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600"
                    >
                      <Eye size={18} />
                    </button>
                    <button
                      onClick={() => handleDeleteReview(review._id)}
                      className="p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-700"
                    >
                      <Trash2 size={18} className="text-red-600 dark:text-red-300" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedMeal && !mealLoading && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 transition"
          onClick={() => setSelectedMealId(null)}
        >
          <div
            className="bg-white dark:bg-gray-900 max-w-2xl w-full mx-4 p-6 rounded-lg relative shadow-2xl ring-1 ring-gray-200 dark:ring-gray-700 overflow-y-auto max-h-[90vh] transition-transform scale-100"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedMealId(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
            >
              <X size={20} />
            </button>

            <div className="overflow-hidden rounded-md mb-4">
              <img
                src={selectedMeal.image}
                alt={selectedMeal.title}
                className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <h3 className="text-3xl font-extrabold mb-3 text-center text-[var(--gold-crayola)]">
              {selectedMeal.title}
            </h3>

            <div className="space-y-2">
              <p className="text-center"> {selectedMeal.description}</p>
              <p><span className="font-semibold text-[var(--gold-crayola)] md:pl-6">Ingredients:</span> {selectedMeal.ingredients?.join(", ")}</p>
              <div className="flex justify-between md:px-6">
                <p><span className="font-semibold text-[var(--gold-crayola)]">Category:</span> {selectedMeal.category}</p>
                <p><span className="font-semibold text-[var(--gold-crayola)]">Price:</span> ${selectedMeal.price.toFixed(2)}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-6 justify-center">
              <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-800 px-3 py-1.5 rounded-full text-sm font-medium shadow-sm">
                ⭐ Rating: {selectedMeal.rating?.toFixed(1) || 0}
              </span>
              <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1.5 rounded-full text-sm font-medium shadow-sm">
                ❤️ Likes: {selectedMeal.likes || 0}
              </span>
              <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1.5 rounded-full text-sm font-medium shadow-sm">
                📝 Reviews: {selectedMeal.reviews_count || 0}
              </span>
            </div>

            <div className="mt-6 flex justify-between border-t border-gray-300 dark:border-gray-700 pt-4 md:px-6">
              <p><span className="font-semibold text-[var(--gold-crayola)]">Distributor:</span> {selectedMeal.distributor_name}</p>
              <p><span className="font-semibold text-[var(--gold-crayola)]">Posted on:</span> {new Date(selectedMeal.post_time).toLocaleDateString()}</p>
            </div>

            <div className="text-center mt-8">
              <button
                onClick={() => setSelectedMealId(null)}
                className="inline-flex items-center justify-center gap-2 bg-[var(--gold-crayola)] text-[var(--smoky-black-1)] px-6 py-2 rounded-md font-semibold hover:scale-[1.03] transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllReviews;
