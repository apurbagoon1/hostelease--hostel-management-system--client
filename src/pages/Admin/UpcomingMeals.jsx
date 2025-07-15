import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import useAuth from "../../hooks/useAuth";

const UpcomingMeals = () => {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const [showModal, setShowModal] = useState(false);

  const { data: meals = [], isLoading } = useQuery({
    queryKey: ["upcoming-meals"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:5000/upcoming-meals");
      return res.data.sort((a, b) => (b.likes || 0) - (a.likes || 0));
    }
  });

  const publishMeal = useMutation({
    mutationFn: async (mealId) => {
      await axios.patch(`http://localhost:5000/upcoming-meals/publish/${mealId}`);
    },
    onSuccess: () => {
      Swal.fire("Published!", "Meal moved to meals collection.", "success");
      queryClient.invalidateQueries(["upcoming-meals"]);
      queryClient.invalidateQueries(["meals"]);
    }
  });


  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      const imageFile = data.image[0];
      const formData = new FormData();
      formData.append("image", imageFile);

      const imgRes = await axios.post(
        `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`,
        formData
      );

      if (imgRes.data.success) {
        const imageUrl = imgRes.data.data.url;
        const mealData = {
          title: data.title,
          category: data.category,
          image: imageUrl,
          ingredients: data.ingredients.split(",").map(i => i.trim()),
          description: data.description,
          price: parseFloat(data.price),
          post_time: new Date(),
          distributor_name: user.displayName,
          distributor_email: user.email,
          rating: 0,
          likes: 0,
          reviews_count: 0
        };
        await axios.post("http://localhost:5000/upcoming-meals", mealData);

        Swal.fire("Added!", "Upcoming meal added.", "success");
        reset();
        setShowModal(false);
        queryClient.invalidateQueries(["upcoming-meals"]);
      }
    } catch (err) {
      console.error(err);
      Swal.fire("Oops...", "Something went wrong!", "error");
    }
  };

  if (isLoading) {
    return <div className="text-center py-20">Loading upcoming meals...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h2 className="text-3xl font-bold text-center mb-6">Upcoming Meals</h2>

      {meals.length === 0 ? (
        <div className="text-center py-20">
          <p className="mb-6 text-lg">No upcoming meals found.</p>
          <button
            onClick={() => setShowModal(true)}
            className="bg-[var(--gold-crayola)] text-black font-bold py-2 px-6 rounded hover:scale-[1.03] transition"
          >
            Add Upcoming Meal
          </button>
        </div>
      ) : (
        <>
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setShowModal(true)}
              className="bg-[var(--gold-crayola)] text-black font-bold py-2 px-6 rounded hover:scale-[1.03] transition"
            >
              Add Upcoming Meal
            </button>
          </div>

          <div className="overflow-x-auto rounded-md">
            <table className="min-w-full border border-gray-500/50 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-center">
              <thead>
                <tr className="bg-[var(--gold-crayola)] text-[var(--smoky-black-1)]">
                  <th className="py-3 px-4">Title</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Likes</th>
                  <th className="py-3 px-4">Distributor</th>
                  <th className="py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {meals.map(meal => (
                  <tr key={meal._id} className="border-b border-gray-500/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                    <td className="py-3 px-4">{meal.title}</td>
                    <td className="py-3 px-4">{meal.category}</td>
                    <td className="py-3 px-4">{meal.likes || 0}</td>
                    <td className="py-3 px-4">{meal.distributor_name}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => publishMeal.mutate(meal._id)}
                        className="py-1 px-3 rounded bg-green-600 hover:bg-green-700 text-white font-semibold"
                      >
                        Publish
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-gray-900 max-w-2xl w-full mx-4 p-6 rounded-lg relative shadow-2xl text-gray-100"
            onClick={e => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold mb-6 text-center">Add Upcoming Meal</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 md:grid-cols-2">
              <div>
                <label>Title</label>
                <input
                  {...register("title", { required: "Title is required" })}
                  className="w-full mt-1 p-2 rounded bg-gray-800 border border-gray-600"
                />
                {errors.title && <p className="text-red-500">{errors.title.message}</p>}
              </div>
              <div>
                <label>Category</label>
                <select
                  {...register("category", { required: "Category is required" })}
                  className="w-full mt-1 p-2 rounded bg-gray-800 border border-gray-600"
                >
                  <option value="">Select category</option>
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                </select>
                {errors.category && <p className="text-red-500">{errors.category.message}</p>}
              </div>
              <div>
                <label>Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  {...register("price", {
                    required: "Price is required",
                    min: { value: 0.01, message: "Price must be greater than 0" }
                  })}
                  className="w-full mt-1 p-2 rounded bg-gray-800 border border-gray-600"
                />
                {errors.price && <p className="text-red-500">{errors.price.message}</p>}
              </div>
              <div>
                <label>Image</label>
                <input
                  type="file"
                  accept="image/*"
                  {...register("image", { required: "Image is required" })}
                  className="w-full mt-1 p-2 rounded bg-gray-800 border border-gray-600"
                />
                {errors.image && <p className="text-red-500">{errors.image.message}</p>}
              </div>
              <div className="md:col-span-2">
                <label>Ingredients (comma separated)</label>
                <input
                  {...register("ingredients", { required: "Ingredients required" })}
                  className="w-full mt-1 p-2 rounded bg-gray-800 border border-gray-600"
                />
                {errors.ingredients && <p className="text-red-500">{errors.ingredients.message}</p>}
              </div>
              <div className="md:col-span-2">
                <label>Description</label>
                <textarea
                  rows={3}
                  {...register("description", { required: "Description required" })}
                  className="w-full mt-1 p-2 rounded bg-gray-800 border border-gray-600"
                ></textarea>
                {errors.description && <p className="text-red-500">{errors.description.message}</p>}
              </div>
              <div className="md:col-span-2 flex gap-4">
                <input
                  readOnly
                  value={user.displayName}
                  className="w-1/2 mt-1 p-2 rounded bg-gray-700 border border-gray-600"
                  placeholder="Distributor Name"
                />
                <input
                  readOnly
                  value={user.email}
                  className="w-1/2 mt-1 p-2 rounded bg-gray-700 border border-gray-600"
                  placeholder="Distributor Email"
                />
              </div>
              <div className="md:col-span-2 text-center mt-4">
                <button type="submit" className="bg-[var(--gold-crayola)] text-black font-bold py-2 px-6 rounded hover:scale-[1.03] transition">
                  Add Meal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpcomingMeals;
