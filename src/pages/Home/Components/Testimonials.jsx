import React from "react";

const Testimonials = () => {
    const reviews = [
        { name: "Rafi", text: "The meals were absolutely delicious and fresh. Highly recommended!" },
        { name: "Sumaiya", text: "Loved the quality and presentation. Will order again!" },
        { name: "Anis", text: "Affordable prices with restaurant quality taste." }
    ];

    return (
        <div
            className="py-20 bg-gradient-to-r from-[#e4c59030] via-[#e4c59060] to-[#e4c59030]"
        >
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-4xl font-bold text-center mb-12 text-[#d5b277]">
                    What Our Students Say
                </h2>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {reviews.map((review, idx) => (
                        <div
                            key={review.name}
                            data-aos="zoom-in"
                            data-aos-delay={idx * 150}
                            className="bg-[#e4c590]/20 p-6 rounded-lg hover:scale-[1.02] shadow-lg hover:shadow-2xl transition-transform"
                        >
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 bg-[#e4c590] text-black rounded-full flex items-center justify-center font-bold text-lg">
                                    {review.name[0]}
                                </div>
                                <h4 className="ml-4 md:text-xl font-semibold text-gray-800">{review.name}</h4>
                            </div>
                            <p className="opacity-70 italic">"{review.text}"</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Testimonials;
