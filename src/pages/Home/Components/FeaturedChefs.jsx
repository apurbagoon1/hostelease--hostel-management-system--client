import React from "react";

const FeaturedChefs = () => {
    const chefs = [
        {
            name: "Chef Tanvir",
            img: "https://i.ibb.co/C5JFRvGg/petr-sevcovic-e5-Q5v-WO55u-U-unsplash.jpg",
            specialty: "Bangladeshi Cuisine",
            experience: "12 Years",
            rating: 4.8
        },
        {
            name: "Chef Hena",
            img: "https://i.ibb.co/m5GXgwdw/fernando-aguilar-Sck-Kc-An-MEi-Q-unsplash.jpg",
            specialty: "Continental Dishes",
            experience: "9 Years",
            rating: 4.6
        },
        {
            name: "Chef Zahin",
            img: "https://i.ibb.co/YBWSzwkS/mohamed-nohassi-Ddgl-Eo-IC2y4-unsplash.jpg",
            specialty: "Italian Specials",
            experience: "7 Years",
            rating: 4.7
        }
    ];

    return (
        <div className="bg-base-200">
            <div className="max-w-7xl mx-auto px-4 py-20">
                <h2
                    className="text-4xl font-bold text-center mb-12"
                    style={{ color: "#d5b277" }}
                >
                    Meet Our Featured Chefs
                </h2>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
                    {chefs.map((chef, idx) => (
                        <div
                            key={chef.name}
                            data-aos="fade-up"
                            data-aos-delay={idx * 150}
                            className="bg-base-100 rounded-xl p-6 text-center shadow-lg hover:shadow-2xl transition duration-300 group"
                        >
                            <div className="relative w-32 md:w-46 h-32 md:h-46 mx-auto mb-5 mt-2.5">
                                <img
                                    src={chef.img}
                                    alt={chef.name}
                                    className="w-32 md:w-46 h-32 md:h-46 object-cover rounded-full border-4 border-[#d5b277] transition-transform duration-300 group-hover:scale-105"
                                />
                                <div
                                    className="absolute bottom-0 right-0 bg-[#d5b27780] text-sm font-semibold px-2 py-1 rounded-full shadow"
                                >
                                    ⭐ {chef.rating}
                                </div>
                            </div>
                            <h3 className="text-2xl tracking-wide font-bold mb-1">{chef.name}</h3>
                            <p className="text-[#d5b277] text-lg mb-2">{chef.specialty}</p>
                            <p className="opacity-70 text-lg">Experience: {chef.experience}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FeaturedChefs;
