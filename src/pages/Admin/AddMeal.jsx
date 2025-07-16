import React from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../hooks/useAuth";
import axios from "axios";
import Swal from "sweetalert2";

const AddMeal = () => {
  const { user } = useAuth();
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      const imageFile = data.image[0];
      const formData = new FormData();
      formData.append('image', imageFile);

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
          ingredients: data.ingredients.split(',').map(i => i.trim()),
          description: data.description,
          price: parseFloat(data.price),
          post_time: new Date(),
          distributor_name: user.displayName,
          distributor_email: user.email,
          rating: 0,
          likes: 0,
          reviews_count: 0
        };

        await axios.post("https://hostelease-server.vercel.app/meals", mealData);

        Swal.fire({
          icon: "success",
          title: "Meal Added",
          text: "Your meal has been added successfully!",
          timer: 2000,
          showConfirmButton: false
        });
        reset();
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!"
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 bg-gray-900 text-gray-100 rounded-md shadow">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Add New Meal</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 md:grid-cols-2">

        <div>
          <label>Title</label>
          <input
            {...register("title", { required: "Title is required" })}
            className="w-full mt-1 p-2 rounded bg-gray-800 border border-gray-600 focus:border-[var(--gold-crayola)]"
          />
          {errors.title && <p className="text-red-500">{errors.title.message}</p>}
        </div>

        <div>
          <label className="block mb-1 font-medium">Category</label>
          <select
            {...register("category", { required: "Category is required" })}
            className="w-full border border-gray-600 bg-gray-800 p-2.5 rounded focus:border-[var(--gold-crayola)] focus:outline-none"
          >
            <option value="">Select category</option>
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Dinner">Dinner</option>
          </select>
          {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>}
        </div>

        <div>
          <label>Price ($)</label>
          <input
            type="number"
            step="0.01"
            {...register("price", {
              required: "Price is required",
              min: {
                value: 0.01,
                message: "Price must be greater than 0"
              }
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
            rows={4}
            {...register("description", { required: "Description required" })}
            className="w-full mt-1 p-2 rounded bg-gray-800 border border-gray-600"
          ></textarea>
          {errors.description && <p className="text-red-500">{errors.description.message}</p>}
        </div>

        <div>
          <label>Distributor Name</label>
          <input
            readOnly
            value={user.displayName}
            className="w-full mt-1 p-2 rounded bg-gray-700 border border-gray-600"
          />
        </div>

        <div>
          <label>Distributor Email</label>
          <input
            readOnly
            value={user.email}
            className="w-full mt-1 p-2 rounded bg-gray-700 border border-gray-600"
          />
        </div>

        <div className="md:col-span-2 text-center mt-4">
          <button type="submit" className="bg-[var(--gold-crayola)] text-black font-bold py-2 px-6 rounded hover:scale-[1.03] cursor-pointer transition">
            Add Meal
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddMeal;
