import React from 'react';
import CoverImage from '../../assets/cover.jpg';
import { Link } from 'react-router';

const Cover = ({ title, highlighted, current }) => {
    return (
        <div className="relative overflow-hidden shadow-xl">
            <div
                className="relative bg-cover bg-center h-[40vh] md:h-[60vh]"
                style={{
                    backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.6), rgba(0,0,0,0.2)), url("${CoverImage}")`
                }}
            >
                <div className="absolute inset-0 max-w-7xl mx-auto flex flex-col justify-center items-start pl-10 md:pl-12 pt-10 md:pt-20 text-white">
                    <p
                        className="mb-1 md:mb-3 text-sm md:text-base uppercase tracking-widest"
                        style={{ color: '#e4c590' }}
                    >
                        {title}
                    </p>
                    <h1 className="text-3xl md:text-5xl tracking-wide font-extrabold mb-1 md:mb-4">
                        HostelEase
                    </h1>
                    <span
                        className="text-2xl md:text-4xl font-bold tracking-wider relative after:block after:w-16 after:h-1 after:mt-1"
                        style={{ color: '#e4c590' }}
                    >
                        {highlighted}
                        <span
                            className="block w-16 h-1 mt-1"
                            style={{ backgroundColor: '#e4c590' }}
                        ></span>
                    </span>
                    <div className="mt-6 flex items-center gap-2 md:gap-4 text-sm md:text-base">
                        <Link
                            to="/"
                            className="hover:underline font-semibold"
                            style={{ color: '#e4c590' }}
                        >
                            Home
                        </Link>
                        <span>|</span>
                        <span className="opacity-90">{current}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cover;
