import React from 'react';
import Hero from './Components/Hero';
import Membership from './Components/Membership';
import MealCategory from './Components/MealCategory';
import FeaturedChefs from './Components/FeaturedChefs';

const Home = () => {
    return (
        <div>
            <Hero></Hero>
            <MealCategory></MealCategory>
            <Membership></Membership>
        </div>
    );
};

export default Home;