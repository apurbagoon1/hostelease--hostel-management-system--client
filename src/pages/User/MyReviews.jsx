import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient, useQueries } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "../../hooks/useAuth";
import { Trash2, Eye, Edit, X } from "lucide-react";
import Swal from "sweetalert2";
import Loading from "../shared/Loading";

const MyReviews = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const [selectedMealId, setSelectedMealId] = useState(null);
  const [editReview, setEditReview] = useState(null);
  const [editText, setEditText] = useState("");

  const { data: reviews = [], isLoading: reviewsLoading } = useQuery({
    queryKey: ["myReviews", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axios.get("http://localhost:5000/reviews");
      return res.data.filter(r => r.userEmail === user?.email);
    }
  });

  const mealQueries = useQueries({
    queries: reviews.map(review => ({
      queryKey: ["meal", review.mealId],
      queryFn: async () => {
        const res = await axios.get(`http://localhost:5000/meals/${review.mealId}`);
        return res.data;
      },
      enabled: !!review.mealId
    }))
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await axios.delete(`http://localhost:5000/reviews/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["myReviews"]);
      Swal.fire("Deleted!", "Your review has been deleted.", "success");
    }
  });

  const editMutation = useMutation({
    mutationFn: async ({ id, content }) => {
      await axios.patch(`http://localhost:5000/reviews/${id}`, { content });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["myReviews"]);
      setEditReview(null);
      Swal.fire("Updated!", "Your review has been updated.", "success");
    }
  });

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This will delete your review.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e4c590",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        deleteMutation.mutate(id);
      }
    });
  };

  const handleEdit = (review) => {
    setEditReview(review);
    setEditText(review.content);
  };

  const handleUpdateReview = () => {
    if (!editText.trim()) {
      return Swal.fire("Error", "Review content cannot be empty.", "error");
    }
    editMutation.mutate({ id: editReview._id, content: editText });
  };

  if (reviewsLoading) return <Loading />;

  return (
    <div className="overflow-x-auto mt-4">
      <h2 className="text-2xl font-bold mb-6 text-[#d5b277]">My Reviews</h2>
      <table className="min-w-full border border-gray-500/50 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-center">
        <thead>
          <tr className="bg-[var(--gold-crayola)] text-[var(--smoky-black-1)]">
            <th className="py-3 px-4">Meal Title</th>
            <th className="py-3 px-4">Likes</th>
            <th className="py-3 px-4">Reviews Count</th>
            <th className="py-3 px-4">Your Review</th>
            <th className="py-3 px-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {reviews.map((review, index) => {
            const meal = mealQueries[index]?.data;

            return (
              <tr
                key={review._id}
                className="border-b border-gray-500/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >
                <td className="py-3 px-4">{review.mealTitle}</td>
                <td className="py-3 px-4">{meal?.likes ?? 0}</td>
                <td className="py-3 px-4">{meal?.reviews_count ?? 0}</td>
                <td className="py-3 px-4 max-w-xs truncate" title={review.content}>
                  {review.content}
                </td>
                <td className="py-3 px-4 flex justify-center items-center gap-3">
                  <button
                    onClick={() => setSelectedMealId(review.mealId)}
                    className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600"
                  >
                    <Eye size={18} />
                  </button>
                  <button
                    onClick={() => handleEdit(review)}
                    className="p-2 rounded-full hover:bg-yellow-200 dark:hover:bg-yellow-700"
                  >
                    <Edit size={18} className="text-yellow-600 dark:text-yellow-300" />
                  </button>
                  <button
                    onClick={() => handleDelete(review._id)}
                    className="p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-700"
                  >
                    <Trash2 size={18} className="text-red-600 dark:text-red-300" />
                  </button>
                </td>
              </tr>
            );
          })}
          {reviews.length === 0 && (
            <tr>
              <td colSpan="5" className="py-6 opacity-70">
                You have not written any reviews yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {selectedMealId && (
        <MealModal
          mealId={selectedMealId}
          onClose={() => setSelectedMealId(null)}
        />
      )}

      {editReview && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 transition"
          onClick={() => setEditReview(null)}
        >
          <div
            className="bg-white dark:bg-gray-900 max-w-md w-full mx-4 p-6 rounded-lg relative shadow-2xl ring-1 ring-gray-200 dark:ring-gray-700"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setEditReview(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
            >
              <X size={20} />
            </button>

            <h3 className="text-xl font-bold mb-4 text-center text-[var(--gold-crayola)]">Edit Your Review</h3>
            <textarea
              className="w-full p-3 rounded bg-base-100 focus:outline-[#d5b277] mb-4"
              rows="4"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
            />
            <button
              onClick={handleUpdateReview}
              className="w-full py-2 rounded bg-[var(--gold-crayola)] text-[var(--smoky-black-1)] font-semibold hover:scale-[1.03] transition"
            >
              Save Changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
};


const MealModal = ({ mealId, onClose }) => {
  const { data: meal, isLoading } = useQuery({
    queryKey: ["meal", mealId],
    enabled: !!mealId,
    queryFn: async () => {
      const res = await axios.get(`http://localhost:5000/meals/${mealId}`);
      return res.data;
    }
  });

  if (isLoading) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 transition"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-900 max-w-2xl w-full mx-4 p-6 rounded-lg relative shadow-2xl ring-1 ring-gray-200 dark:ring-gray-700 overflow-y-auto max-h-[90vh] transition-transform scale-100"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
        >
          <X size={20} />
        </button>

        <div className="overflow-hidden rounded-md mb-4">
          <img
            src={meal.image}
            alt={meal.title}
            className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <h3 className="text-3xl font-extrabold mb-3 text-center text-[var(--gold-crayola)]">
          {meal.title}
        </h3>

        <div className="space-y-2">
          <p className="text-center">{meal.description}</p>
          <p><span className="font-semibold text-[var(--gold-crayola)] md:pl-6">Ingredients:</span> {meal.ingredients?.join(", ")}</p>
          <div className="flex justify-between md:px-6">
            <p><span className="font-semibold text-[var(--gold-crayola)]">Category:</span> {meal.category}</p>
            <p><span className="font-semibold text-[var(--gold-crayola)]">Price:</span> ${meal.price.toFixed(2)}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mt-6 justify-center">
          <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-800 px-3 py-1.5 rounded-full text-sm font-medium shadow-sm">
            ⭐ Rating: {meal.rating?.toFixed(1) || 0}
          </span>
          <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1.5 rounded-full text-sm font-medium shadow-sm">
            ❤️ Likes: {meal.likes || 0}
          </span>
          <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1.5 rounded-full text-sm font-medium shadow-sm">
            📝 Reviews: {meal.reviews_count || 0}
          </span>
        </div>

        <div className="mt-6 flex justify-between border-t border-gray-300 dark:border-gray-700 pt-4 md:px-6">
          <p><span className="font-semibold text-[var(--gold-crayola)]">Distributor:</span> {meal.distributor_name}</p>
          <p><span className="font-semibold text-[var(--gold-crayola)]">Posted on:</span> {new Date(meal.post_time).toLocaleDateString()}</p>
        </div>

        <div className="text-center mt-8">
          <button
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 bg-[var(--gold-crayola)] text-[var(--smoky-black-1)] px-6 py-2 rounded-md font-semibold hover:scale-[1.03] transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyReviews;
