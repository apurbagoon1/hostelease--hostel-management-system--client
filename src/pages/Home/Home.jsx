import React from 'react';
import Hero from './Components/Hero';
import Membership from './Components/Membership';
import MealCategory from './Components/MealCategory';
import FeaturedChefs from './Components/FeaturedChefs';
import Testimonials from './Components/Testimonials';

const Home = () => {
    return (
        <div>
            <Hero></Hero>
            <MealCategory></MealCategory>
            <FeaturedChefs></FeaturedChefs>
            <Testimonials></Testimonials>
            <Membership></Membership>
        </div>
    );
};

export default Home;