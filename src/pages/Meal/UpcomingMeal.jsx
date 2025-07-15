import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate, useLocation } from "react-router";
import Swal from "sweetalert2";
import useAuth from "../../hooks/useAuth";
import Loading from "../shared/Loading";
import Cover from "../shared/Cover";

const UpcomingMeals = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const queryClient = useQueryClient();
    const [likedMeals, setLikedMeals] = useState({});

    // Fetch user data to check subscription badge
    const { data: userData } = useQuery({
        queryKey: ["userData", user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axios.get(`http://localhost:5000/users/${user.email}`);
            return res.data;
        }
    });

    // Fetch upcoming meals
    const { data: upcomingMeals = [], isLoading } = useQuery({
        queryKey: ["upcoming-meals"],
        queryFn: async () => {
            const res = await axios.get("http://localhost:5000/upcoming-meals");
            return res.data;
        }
    });

    // Like mutation
    const likeMutation = useMutation({
        mutationFn: async (mealId) => {
            return await axios.patch(`http://localhost:5000/upcoming-meals/like/${mealId}`, {
                email: user.email
            });
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["upcoming-meals"]);
        }
    });

    // Handle like
    const handleLike = (meal) => {
        if (!user) {
            return Swal.fire({
                icon: "info",
                title: "Login Required",
                text: "Please log in to like this meal.",
                confirmButtonColor: "#e4c590"
            }).then((result) => {
                if (result.isConfirmed) {
                    navigate("/login", { state: { from: location } });
                }
            });
        }

        const allowedBadges = ["Silver", "Gold", "Platinum"];
        if (!allowedBadges.includes(userData?.badge)) {
            return Swal.fire({
                icon: "warning",
                title: "Subscription Needed",
                text: "Only Silver, Gold or Platinum users can like meals.",
                confirmButtonColor: "#e4c590"
            });
        }

        if (meal.likedBy?.includes(user.email)) return;

        setLikedMeals(prev => ({ ...prev, [meal._id]: true }));
        likeMutation.mutate(meal._id);
    };

    if (isLoading) return <Loading />;

    return (
        <>
            <Cover
                title="Our Special Meals"
                highlighted="Explore Delicious Meals"
                current="Upcoming Meals"
            />

            <div className="max-w-6xl mx-auto px-4 py-16">
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {upcomingMeals.map(meal => (
                        <div key={meal._id} className="group bg-base-100 rounded-lg overflow-hidden shadow-lg hover:shadow-[#e4c590]/40 transition">
                            <div className="overflow-hidden">
                                <img
                                    src={meal.image}
                                    alt={meal.title}
                                    className="w-full h-56 object-cover group-hover:scale-105 duration-300"
                                />
                            </div>
                            <div className="p-5">
                                <h3 className="text-xl font-bold mb-2 text-[#d5b277]">{meal.title}</h3>
                                <p className="flex-grow opacity-80 mb-3">{meal.description.slice(0, 80)}...</p>
                                <div className="flex items-center justify-between mb-3">
                                    <span className="opacity-70">
                                        {meal.category}
                                    </span>
                                    <span className="font-semibold text-lg" style={{ color: "#e4c590" }}>
                                        ${meal.price?.toFixed(2)}
                                    </span>
                                </div>
                                <button
                                    onClick={() => handleLike(meal)}
                                    disabled={meal.likedBy?.includes(user?.email) || likedMeals[meal._id]}
                                    className={`block w-full text-center py-2 rounded-md mt-3 transition font-medium
                    ${meal.likedBy?.includes(user?.email) || likedMeals[meal._id]
                                            ? "bg-gray-500/50 text-white cursor-not-allowed"
                                            : "bg-[#e4c590] text-black hover:bg-[#d5b277]"}`}
                                >
                                    {meal.likedBy?.includes(user?.email) || likedMeals[meal._id]
                                        ? `Liked (${meal.likes})`
                                        : `Like (${meal.likes})`}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default UpcomingMeals;
