import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router";
import axios from "axios";
import { FaHeart, FaRegHeart, FaCalendarAlt, FaUser, FaStar, FaRegStar } from "react-icons/fa";
import Loading from "../shared/Loading";
import Cover from "../shared/Cover";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";

const MealDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [meal, setMeal] = useState(null);
  const [liked, setLiked] = useState(false);
  const [userData, setUserData] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState("");
  const [userRating, setUserRating] = useState(0);

  const location = useLocation();

  useEffect(() => {
    axios.get(`http://localhost:5000/meals/${id}`)
      .then(res => {
        setMeal(res.data);

        // Check if user already liked
        if (user && res.data.likedBy?.includes(user.email)) {
          setLiked(true);
        }
      })
      .catch(err => console.error(err));
  }, [id, user]);

  useEffect(() => {
    if (user?.email) {
      axios.get(`http://localhost:5000/users/${user.email}`)
        .then(res => setUserData(res.data))
        .catch(err => console.error("User fetch error:", err));
    }
  }, [user]);

  useEffect(() => {
    axios.get(`http://localhost:5000/reviews/${id}`)
      .then(res => setReviews(res.data))
      .catch(err => console.error("Reviews fetch error:", err));
  }, [id]);

  if (!meal) return <Loading />;

  const handleLike = () => {
    if (!user) {
      Swal.fire({
        icon: "info",
        title: "Login Required",
        text: "Please log in to like this meal.",
        confirmButtonColor: "#e4c590"
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/login", { state: { from: location } });
        }
      });
      return;
    }

    if (liked) return;

    axios.patch(`http://localhost:5000/meals/like/${id}`, { email: user.email })
      .then(() => {
        setMeal(prev => ({
          ...prev,
          likes: prev.likes + 1,
          likedBy: [...(prev.likedBy || []), user.email]
        }));
        setLiked(true);
      })
      .catch(err => console.error(err));
  };

  const handleRequestMeal = () => {
    if (!user) {
      Swal.fire({
        icon: "info",
        title: "Login Required",
        text: "Please log in to request this meal.",
        confirmButtonColor: "#e4c590"
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/login", { state: { from: location } });
        }
      });
      return;
    }

    const allowedBadges = ["Silver", "Gold", "Platinum"];

    if (!allowedBadges.includes(userData?.badge)) {
      Swal.fire({
        icon: "warning",
        title: "Access Denied",
        text: "You need a package subscription to request this meal.",
        confirmButtonColor: "#e4c590"
      });
      return;
    }

    const requestData = {
      userEmail: user.email,
      userName: user.displayName,
      userPhoto: user.photoURL,
      mealId: meal._id,
      mealTitle: meal.title,
      status: "pending",
      requestedAt: new Date()
    };

    axios.post("http://localhost:5000/meal-requests", requestData)
      .then(res => {
        if (res.data.insertedId) {
          Swal.fire({
            icon: "success",
            title: "Meal Requested",
            text: "Your meal request has been submitted.",
            confirmButtonColor: "#e4c590"
          });
        } else {
          throw new Error("Request failed");
        }
      })
      .catch(err => {
        console.log(err);
        Swal.fire({
          icon: "error",
          title: "Failed",
          text: "Something went wrong while requesting.",
          confirmButtonColor: "#e4c590"
        });
      });
  };

  const handleSubmitReview = () => {
    if (!user) {
      Swal.fire({
        icon: "info",
        title: "Login Required",
        text: "Please log in to post a review.",
        confirmButtonColor: "#e4c590"
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/login", { state: { from: location } });
        }
      });
      return;
    }

    if (!newReview.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Empty Review",
        text: "Please write something before submitting.",
        confirmButtonColor: "#e4c590"
      });
      return;
    }

    const reviewData = {
      mealId: id,
      userName: user.displayName,
      userPhoto: user.photoURL,
      content: newReview,
      date: new Date()
    };

    axios.post("http://localhost:5000/reviews", reviewData)
      .then(() => {
        setReviews(prev => [reviewData, ...prev]);
        setNewReview("");
        Swal.fire({
          icon: "success",
          title: "Review Added",
          confirmButtonColor: "#e4c590"
        });
      })
      .catch(err => console.error("Review post error:", err));
  };

  const handleSubmitRating = () => {
    if (!user) {
      Swal.fire({
        icon: "info",
        title: "Login Required",
        text: "Please log in to rate this meal.",
        confirmButtonColor: "#e4c590"
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/login", { state: { from: location } });
        }
      });
      return;
    }

    if (userRating <= 0 || userRating > 5) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Rating",
        text: "Please select a rating between 1 and 5.",
        confirmButtonColor: "#e4c590"
      });
      return;
    }

    axios.patch(`http://localhost:5000/meals/rate/${id}`, {
      rating: userRating,
      userEmail: user.email
    })
      .then(() => {
        setMeal(prev => ({
          ...prev,
          rating: ((prev.rating * prev.reviews_count + userRating) / (prev.reviews_count + 1)),
          reviews_count: prev.reviews_count + 1
        }));
        Swal.fire({
          icon: "success",
          title: "Thank you for rating!",
          confirmButtonColor: "#e4c590"
        });
      })
      .catch(err => console.error("Rating error:", err));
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
            <h2 className="text-4xl font-bold text-[#d5b277]">{meal.title}</h2>
            <p className="opacity-80 leading-relaxed">{meal.description}</p>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-8 opacity-80 mt-2 pb-1 border-b border-gray-500/50">
              <div className="flex items-center gap-2">
                <FaCalendarAlt className="text-[#d5b277]" />
                <span>{new Date(meal.post_time).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaUser className="text-[#d5b277]" />
                <span>{meal.distributor_name}</span>
              </div>
            </div>

            <div className="pt-1">
              <h3 className="text-xl font-semibold mb-2 text-[#d5b277]">Ingredients</h3>
              <ul className="list-disc ml-6 opacity-80 space-y-1">
                {meal.ingredients.map((ing, idx) => (
                  <li key={idx}>{ing}</li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between mt-4">
              <span className="text-2xl font-bold text-[#d5b277]">${meal.price.toFixed(2)}</span>
              <div className="flex items-center gap-2 text-yellow-400 text-lg">
                <FaStar className="text-yellow-400 text-xl" /> {meal.rating?.toFixed(1) || 0}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <button
                onClick={handleLike}
                className={`flex items-center justify-center gap-2 px-4 py-2 rounded bg-[#e4c590] text-black font-medium 
    ${liked ? "cursor-not-allowed opacity-70" : "hover:bg-[#d5b277] hover:scale-[1.02] cursor-pointer"} 
    transition`}
              >
                {liked ? <FaHeart /> : <FaRegHeart />} Like ({meal.likes})
              </button>

              <button
                onClick={handleRequestMeal}
                className="px-4 py-2 rounded border border-[#e4c590] text-[#e4c590] hover:bg-[#e4c590] hover:text-black font-medium transition cursor-pointer"
              >
                Request Meal
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-gray-500/50 pt-10">
          <h3 className="text-2xl font-bold mb-6 text-[#d5b277]">
            Reviews ({reviews.length})
          </h3>

          <div className="space-y-6 mb-8">
            {reviews.length === 0 && (
              <p className="opacity-80">No reviews yet. Be the first to write one!</p>
            )}

            {reviews.map((rev, idx) => (
              <div key={idx} className="flex items-start gap-4 bg-base-100 p-4 rounded-lg shadow">
                <img src={rev.userPhoto} alt={rev.userName} className="w-12 h-12 rounded-full" />
                <div>
                  <h4 className="font-semibold text-[#e4c590]">{rev.userName}</h4>
                  <p className="opacity-80">{rev.content}</p>
                  <small className="opacity-60">{new Date(rev.date).toLocaleDateString()}</small>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <textarea
              className="w-full p-3 shadow rounded bg-base-100 focus:outline-[#d5b277]"
              rows="4"
              placeholder="Write your review here..."
              value={newReview}
              onChange={(e) => setNewReview(e.target.value)}
            />
            <button
              onClick={handleSubmitReview}
              className="mt-4 px-6 py-2 bg-[#d5b277] text-black rounded hover:bg-[#d5b277] hover:scale-[1.03] transition font-medium cursor-pointer"
            >
              Post Review
            </button>
          </div>
        </div>

        <div className="mt-16 border-t border-gray-500/50 pt-10">
          <h3 className="text-2xl font-bold mb-4 text-[#d5b277]">
            Rate This Meal
          </h3>
          <div className="flex items-center gap-4">
            {[1, 2, 3, 4, 5].map(num => (
              <button
                key={num}
                onClick={() => setUserRating(num)}
                className="text-3xl transition hover:scale-110"
              >
                {userRating >= num
                  ? <FaStar className="text-yellow-400" />
                  : <FaRegStar className="text-gray-500/50" />}
              </button>
            ))}
            <button
              onClick={handleSubmitRating}
              className="ml-4 px-4 py-2 bg-[#e4c590] text-black rounded hover:bg-[#d5b277] transition font-medium cursor-pointer"
            >
              Submit Rating
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default MealDetail;
