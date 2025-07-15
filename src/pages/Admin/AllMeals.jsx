import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Eye, Edit, Trash2, X } from "lucide-react";
import Swal from "sweetalert2";
import useAuth from "../../hooks/useAuth";
import Loading from "../shared/Loading";

const fetchMeals = async () => {
  const res = await axios.get("http://localhost:5000/meals");
  return res.data;
};

const AllMeals = () => {
  const { user } = useAuth();
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [selectedEditMeal, setSelectedEditMeal] = useState(null);
  const [sortOption, setSortOption] = useState("");

  const { data: meals = [], isLoading, refetch } = useQuery({
    queryKey: ["allMeals", { sort: sortOption }],
    queryFn: fetchMeals,
    enabled: !!user?.email
  });

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const updatedMeal = {
      title: form.title.value,
      category: form.category.value,
      price: parseFloat(form.price.value),
      description: form.description.value,
      ingredients: form.ingredients.value.split(',').map(i => i.trim()),
    };

    try {
      const imageFile = form.image.files[0];
      if (imageFile) {
        const imgForm = new FormData();
        imgForm.append('image', imageFile);
        const imgRes = await axios.post(
          `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`,
          imgForm
        );
        if (imgRes.data.success) {
          updatedMeal.image = imgRes.data.data.url;
        }
      }

      await axios.patch(`http://localhost:5000/meals/${selectedEditMeal._id}`, updatedMeal);
      setSelectedEditMeal(null);
      refetch();
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update meal. Try again.");
    }
  };

  const handleDelete = async (id) => {
    const confirmResult = await Swal.fire({
      title: "Are you sure?",
      text: "This meal will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!"
    });

    if (!confirmResult.isConfirmed) return;

    try {
      await axios.delete(`http://localhost:5000/meals/${id}`);
      refetch();
      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "The meal has been deleted.",
        timer: 2000,
        showConfirmButton: false
      });
    } catch (err) {
      console.error("Error deleting meal:", err);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Failed to delete meal. Try again."
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-center mb-10 text-[var(--gold-crayola)]">
        All Meals
      </h2>

      <div className="mb-6 flex justify-end">
        <select
          onChange={(e) => setSortOption(e.target.value)}
          value={sortOption}
          className="border p-2 pr-5 rounded bg-gray-800 text-white"
        >
          <option value="">Sort by</option>
          <option value="likes">Most Likes</option>
          <option value="reviews">Most Reviews</option>
          <option value="asc">Price: Low to High</option>
          <option value="desc">Price: High to Low</option>
        </select>
      </div>

      {isLoading ? (
        <Loading />
      ) : meals.length === 0 ? (
        <p className="text-center text-gray-400">No meals found.</p>
      ) : (
        <div className="overflow-x-auto rounded-md">
          <table className="min-w-full border border-gray-500/50 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-center">
            <thead>
              <tr className="bg-[var(--gold-crayola)] text-[var(--smoky-black-1)]">
                <th className="py-3 px-4">Title</th>
                <th className="py-3 px-4">Likes</th>
                <th className="py-3 px-4">Reviews</th>
                <th className="py-3 px-4">Rating</th>
                <th className="py-3 px-4">Distributor</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {meals.map(meal => (
                <tr key={meal._id} className="border-b border-gray-500/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                  <td className="py-3 px-4">{meal.title}</td>
                  <td className="py-3 px-4">{meal.likes || 0}</td>
                  <td className="py-3 px-4">{meal.reviews_count || 0}</td>
                  <td className="py-3 px-4">{meal.rating?.toFixed(1) || 0}</td>
                  <td className="py-3 px-4">{meal.distributor_name}</td>
                  <td className="py-3 px-4 flex justify-center items-center gap-3">
                    <button
                      onClick={() => setSelectedMeal(meal)}
                      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600"
                    >
                      <Eye size={18} />
                    </button>
                    <button
                      onClick={() => setSelectedEditMeal(meal)}
                      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600"
                    >
                      <Edit size={18} />
                    </button>

                    <button
                      onClick={() => handleDelete(meal._id)}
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

      {selectedMeal && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 transition"
          onClick={() => setSelectedMeal(null)}
        >
          <div
            className="bg-white dark:bg-gray-900 max-w-2xl w-full mx-4 p-6 rounded-lg relative shadow-2xl ring-1 ring-gray-200 dark:ring-gray-700 overflow-y-auto max-h-[90vh] transition-transform scale-100"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedMeal(null)}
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
                onClick={() => setSelectedMeal(null)}
                className="inline-flex items-center justify-center gap-2 bg-[var(--gold-crayola)] text-[var(--smoky-black-1)] px-6 py-2 rounded-md font-semibold hover:scale-[1.03] transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedEditMeal && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 transition"
          onClick={() => setSelectedEditMeal(null)}
        >
          <div
            className="bg-white dark:bg-gray-900 max-w-2xl w-full mx-4 p-6 rounded-xl relative shadow-2xl ring-1 ring-gray-200 dark:ring-gray-700 overflow-y-auto max-h-[90vh]"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedEditMeal(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
            >
              <X size={20} />
            </button>

            <h3 className="text-2xl font-bold mb-6 text-center text-[var(--gold-crayola)]">
              Edit Meal: {selectedEditMeal.title}
            </h3>

            <form
              onSubmit={(e) => handleEditSubmit(e)}
              className="grid gap-4 md:grid-cols-2"
            >
              <div>
                <label>Title</label>
                <input
                  defaultValue={selectedEditMeal.title}
                  name="title"
                  className="w-full mt-1 p-2 rounded bg-gray-800 border border-gray-600"
                />
              </div>

              <div>
                <label>Category</label>
                <select
                  defaultValue={selectedEditMeal.category}
                  name="category"
                  className="w-full border border-gray-600 bg-gray-800 p-2.5 rounded"
                >
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                </select>
              </div>

              <div>
                <label>Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  defaultValue={selectedEditMeal.price}
                  name="price"
                  className="w-full mt-1 p-2 rounded bg-gray-800 border border-gray-600"
                />
              </div>

              <div>
                <label>Image</label>
                <input
                  type="file"
                  accept="image/*"
                  name="image"
                  className="w-full mt-1 p-2 rounded bg-gray-800 border border-gray-600"
                />
                <p className="text-xs text-gray-400 mt-1">Leave empty to keep current image.</p>
              </div>

              <div className="md:col-span-2">
                <label>Ingredients (comma separated)</label>
                <input
                  defaultValue={selectedEditMeal.ingredients?.join(", ")}
                  name="ingredients"
                  className="w-full mt-1 p-2 rounded bg-gray-800 border border-gray-600"
                />
              </div>

              <div className="md:col-span-2">
                <label>Description</label>
                <textarea
                  defaultValue={selectedEditMeal.description}
                  name="description"
                  rows="3"
                  className="w-full mt-1 p-2 rounded bg-gray-800 border border-gray-600"
                ></textarea>
              </div>

              <div className="md:col-span-2 text-center mt-4">
                <button
                  type="submit"
                  className="bg-[var(--gold-crayola)] text-black font-bold py-2 px-6 rounded hover:scale-[1.03] cursor-pointer transition"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllMeals;
