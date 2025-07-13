import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";
import { FaHeart, FaRegHeart, FaCalendarAlt, FaUser, FaEnvelope } from "react-icons/fa";
import Loading from "../shared/Loading";
import Cover from "../shared/Cover";

const MealDetail = () => {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    axios.get(`http://localhost:5000/meals/${id}`)
      .then(res => setMeal(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!meal) return <Loading></Loading>;

  const handleLike = () => {
    setLiked(!liked);
  };

  return (
    <>
      <Cover 
        title="Delicious Meal"
        highlighted={meal.title}
        current="Meal Details"
      />

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="overflow-hidden shadow-xl">
            <img 
              src={meal.image} 
              alt={meal.title}
              className="w-full h-full md:h-96 rounded-lg object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          <div className="space-y-2">
            <h2 className="text-4xl font-bold text-[#e4c590]">{meal.title}</h2>
            <p className="text-gray-300 leading-relaxed">{meal.description}</p>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-10 text-gray-400 mt-2 pb-1 border-b border-gray-700">
              <div className="flex items-center gap-2">
                <FaCalendarAlt className="text-[#e4c590]" />
                <span>{new Date(meal.post_time).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaUser className="text-[#e4c590]" />
                <span>{meal.distributor_name}</span>
              </div>
            </div>

            <div className="pt-1">
              <h3 className="text-xl font-semibold mb-2 text-[#e4c590]">Ingredients</h3>
              <ul className="list-disc ml-6 text-gray-400 space-y-1">
                {meal.ingredients.map((ing, idx) => (
                  <li key={idx}>{ing}</li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between mt-4">
              <span className="text-2xl font-bold text-[#e4c590]">${meal.price.toFixed(2)}</span>
              <div className="flex items-center gap-2 text-yellow-400 text-lg">
                ⭐ {meal.rating?.toFixed(1) || 0}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <button
                onClick={handleLike}
                className="flex items-center justify-center gap-2 px-4 py-2 rounded bg-[#e4c590] text-black font-medium hover:bg-[#d5b277] hover:scale-[1.02] transition cursor-pointer"
              >
                {liked ? <FaHeart /> : <FaRegHeart />} Like ({meal.likes})
              </button>
              <button
                className="px-4 py-2 rounded border border-[#e4c590] text-[#e4c590] hover:bg-[#e4c590] hover:text-black font-medium transition cursor-pointer"
              >
                Request Meal
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-gray-700 pt-10">
          <h3 className="text-2xl font-bold mb-4 text-[#e4c590]">
            Reviews ({meal.reviews_count})
          </h3>
          <div className="text-gray-400">
            <p>All Reviews</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default MealDetail;
