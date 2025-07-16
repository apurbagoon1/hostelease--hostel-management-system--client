import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";

const categories = ["All", "Breakfast", "Lunch", "Dinner"];

const MealCategory = () => {
  const [tabIndex, setTabIndex] = useState(0);
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    const category = categories[tabIndex];
    const query = category === "All" ? "" : `?categories=${category}`;
    axios.get(`https://hostelease-server.vercel.app/meals${query}`)
      .then(res => setMeals(res.data))
      .catch(err => console.error(err));
  }, [tabIndex]);

  return (
    <div className="py-16 max-w-7xl mx-auto px-4">
      <h2 className="text-4xl font-bold text-center mb-10"
        style={{ color: "#d5b277" }}>
        Meals by Category
      </h2>

      <Tabs selectedIndex={tabIndex} onSelect={index => setTabIndex(index)}>
        <TabList className="flex justify-center gap-6 mb-8 border-none">
          {categories.map(cat => (
            <Tab
              key={cat}
              className="cursor-pointer py-2 px-5 rounded-full border transition duration-300
                       border-gray-500/50 hover:bg-[#e4c590]/40 
                        react-tabs__tab--selected:bg-[#e4c590] react-tabs__tab--selected:text-black"
              selectedClassName="bg-[#e4c590]/60 font-semibold"
            >
              {cat}
            </Tab>
          ))}
        </TabList>

        {categories.map(cat => (
          <TabPanel key={cat}>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
              {meals.map(meal => (
                <div key={meal._id} className="group bg-base-100 rounded-lg overflow-hidden shadow-lg hover:shadow-[#e4c590]/40 transition">
                  <div className="overflow-hidden">
                    <img
                      src={meal.image}
                      alt={meal.title}
                      className="w-full h-56 object-cover group-hover:scale-105 duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-[#d5b277]">{meal.title}</h3>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-yellow-400">⭐ {meal.rating?.toFixed(1) || 0}</span>
                      <span className="font-semibold text-lg" style={{ color: "#e4c590" }}>
                        ${meal.price.toFixed(2)}
                      </span>
                    </div>
                    <Link
                      to={`/meal/${meal._id}`}
                      className="block w-full text-center py-2 rounded-md mt-3 transition
                                 bg-[#e4c590] text-black font-medium hover:bg-[#d5b277]"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            {meals.length === 0 && (
              <p className="text-center text-gray-400 mt-10 text-lg">No meals found in this category.</p>
            )}
          </TabPanel>
        ))}
      </Tabs>
    </div>
  );
};

export default MealCategory;
