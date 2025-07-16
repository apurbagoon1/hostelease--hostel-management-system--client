import React, { useState, useEffect } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import axios from "axios";
import { Link } from "react-router";
import { FaSpinner } from "react-icons/fa";
import Cover from "../shared/Cover";

const MealsPage = () => {
  const [meals, setMeals] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState(["All"]);
  const [priceOrder, setPriceOrder] = useState("");

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    if (value === "All") {
      setCategories(["All"]);
    } else {
      let updated = categories.includes("All")
        ? [value]
        : categories.includes(value)
          ? categories.filter(c => c !== value)
          : [...categories, value];
      if (updated.length === 0) updated = ["All"];
      setCategories(updated);
    }
    setPage(1);
    setMeals([]);
    setHasMore(true);
  };

  const handlePriceChange = (e) => {
    setPriceOrder(e.target.value);
    setPage(1);
    setMeals([]);
    setHasMore(true);
  };

  const fetchMeals = async (pageNumber = page) => {
    try {
      const res = await axios.get(`https://hostelease-server.vercel.app/meals`, {
        params: {
          page: pageNumber,
          limit: 6,
          skip: (pageNumber - 1) * 6,
          search,
          categories: categories.includes("All") ? "" : categories.join(","),
          sort: priceOrder
        }
      });

      if (!res.data.length) {
        setHasMore(false);
        return;
      }

      setMeals(prev => {
        const combined = pageNumber === 1 ? res.data : [...prev, ...res.data];
        const unique = Array.from(new Map(combined.map(item => [item._id, item])).values());
        return unique;
      });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    setPage(1);
    setMeals([]);
    setHasMore(true);
    fetchMeals(1);
  }, [search, categories, priceOrder]);


  useEffect(() => {
    fetchMeals();
  }, [page]);


  return (
    <div>
      <Cover
        title="Our Special Meals"
        highlighted="Explore Delicious Meals"
        current="Meals"
      />
      <div className="max-w-7xl mx-auto px-4 lg:px-2 py-12 flex flex-col md:flex-row gap-6">
        {/* Filter Section */}
        <div className="md:w-1/4 space-y-5">
          {/* Search */}
          <div className="rounded-md">
            <h4 className="text-lg font-semibold text-[#e4c590] mb-2">Search Meals</h4>
            <input
              type="text"
              className="w-full px-3 py-2 rounded border border-gray-500/50 bg-transparent"
              placeholder="Search by name..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
                setMeals([]);
                setHasMore(true);
              }}
            />
          </div>

          {/* Filter by Category */}
          <div className="bg-base-100 p-4 rounded-md">
            <h4 className="text-lg font-semibold text-[#e4c590] mb-2">Filter by Category</h4>
            {["All", "Breakfast", "Lunch", "Dinner"].map(cat => (
              <div key={cat} className="flex items-center gap-2 mb-1">
                <input
                  type="checkbox"
                  value={cat}
                  checked={categories.includes(cat)}
                  onChange={handleCategoryChange}
                  className="accent-[#e4c590]"
                />
                <span>{cat}</span>
              </div>
            ))}
          </div>

          {/* Filter by Price */}
          <div className="bg-base-100 p-4 rounded-md">
            <h4 className="text-lg font-semibold text-[#e4c590] mb-2">Filter by Price</h4>
            <div className="flex items-center gap-2 mb-1">
              <input
                type="radio"
                name="price"
                value="asc"
                checked={priceOrder === "asc"}
                onChange={handlePriceChange}
                className="accent-[#e4c590]"
              />
              <span>Low to High</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="radio"
                name="price"
                value="desc"
                checked={priceOrder === "desc"}
                onChange={handlePriceChange}
                className="accent-[#e4c590]"
              />
              <span>High to Low</span>
            </div>
          </div>
        </div>

        {/* Meal Cards */}
        <div className="md:w-3/4">
          <InfiniteScroll
            dataLength={meals.length}
            next={() => setPage(prev => prev + 1)}
            hasMore={hasMore}
            loader={
              <div className="flex items-center justify-center gap-2 text-gray-400 my-6">
                <FaSpinner className="animate-spin text-xl" />
                <p>Loading more meals...</p>
              </div>
            }
            endMessage={
              <p className="text-center text-gray-400 mt-8">
                <b>No more meals to load.</b>
              </p>
            }
          >
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
              {meals.map(meal => (
                <div key={meal._id} className="group bg-base-100 rounded-md overflow-hidden shadow hover:shadow-lg transition">
                  <img
                    src={meal.image}
                    alt={meal.title}
                    className="w-full h-56 object-cover group-hover:scale-105 duration-300"
                  />
                  <div className="p-5">
                    <h3 className="text-xl font-bold mb-1 group-hover:text-[#d5b277]">{meal.title}</h3>
                    <p className="text-sm text-gray-400 mb-2">{meal.category}</p>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-yellow-400">⭐ {meal.rating?.toFixed(1) || 0}</span>
                      <span className="text-[#e4c590] font-semibold text-lg">${meal.price.toFixed(2)}</span>
                    </div>
                    <Link
                      to={`/meal/${meal._id}`}
                      className="mt-3 block text-center py-2 rounded-md transition bg-[#e4c590] text-black font-medium hover:bg-[#d5b277]"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </InfiniteScroll>
        </div>
      </div>
    </div>
  );
};

export default MealsPage;
