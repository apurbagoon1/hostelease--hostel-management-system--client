import React, { useState, useEffect, useRef } from "react";
import {
    FaMapMarkerAlt, FaClock, FaPhoneAlt, FaEnvelope,
    FaBars, FaTimes, FaBell
} from "react-icons/fa";
import { Link, NavLink, useNavigate } from "react-router";
import logo from "../../assets/logo.png";
import useAuth from "../../hooks/useAuth";

const Navbar = () => {
    const { user, logOut } = useAuth();
    const navigate = useNavigate();
    const [navOpen, setNavOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const links = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Meals", path: "/meals" },
        { name: "Upcoming Meals", path: "/upcoming-meals" },
    ];

    return (
        <>
            {/* Top Bar */}
            <div className="fixed top-0 left-0 w-full z-50 transition-all duration-300 hidden lg:flex justify-between items-center text-sm text-[var(--quick-silver)] px-16 py-2 bg-transparent border-b border-[#e4c59050]">
                <div className="flex items-center space-x-6">
                    <span className="flex items-center space-x-1">
                        <FaMapMarkerAlt />
                        <span>University Rd, Campus City, BD 1212</span>
                    </span>
                    <div className="h-3 w-px bg-[#e4c59080]"></div>
                    <span className="flex items-center space-x-1">
                        <FaClock />
                        <span>Daily : 8.00 am to 10.00 pm</span>
                    </span>
                </div>
                <div className="flex items-center space-x-6">
                    <span className="flex items-center space-x-1">
                        <FaPhoneAlt />
                        <span>+880 123 456 789</span>
                    </span>
                    <div className="h-3 w-px bg-[#e4c59080]"></div>
                    <span className="flex items-center space-x-1">
                        <FaEnvelope />
                        <span>info@hostelease.com</span>
                    </span>
                </div>
            </div>

            <header
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 
          ${scrolled ? "backdrop-blur-2xl bg-gray-500/50 py-4 shadow-lg" : "bg-transparent py-4 lg:py-12"}`}
            >
                <div className="container max-w-7xl mx-auto flex justify-between items-center px-6">
                    {/* Logo */}
                    <Link to="/" onClick={() => setNavOpen(false)}>
                        <div className="flex items-center space-x-3">
                            <img src={logo} alt="HostelEase" className="w-10 md:w-12 h-10 md:h-12" />
                            <h1 className="text-2xl tracking-wider font-semibold text-[var(--gold-crayola)]">HostelEase</h1>
                        </div>
                    </Link>

                    {/* Nav Links */}
                    <nav className="hidden lg:flex space-x-10">
                        {links.map(link => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) =>
                                    `relative p-2 uppercase text-sm tracking-widest transition hover:text-[var(--gold-crayola)]
                  ${isActive ? 'text-[var(--gold-crayola)] after:content-[""] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[var(--gold-crayola)]'
                                        : 'text-white'}`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="hidden lg:flex items-center space-x-8">
                        <div className="relative cursor-pointer">
                            <FaBell className="text-[var(--gold-crayola)] text-xl hover:scale-110 transition-transform" />
                            <span className="absolute -top-2 -right-2 bg-[var(--gold-crayola)] text-[var(--smoky-black-1)] rounded-full px-1 text-xs font-bold">3</span>
                        </div>

                        {user ? (
                            <div className="relative" ref={dropdownRef}>
                                <img
                                    src={user.photoURL || "https://i.ibb.co/sqD4KfK/avatar.png"}
                                    alt="Profile"
                                    className="w-12 h-12 rounded-full ring ring-[var(--gold-crayola)] cursor-pointer"
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                />
                                <div
                                    className={`absolute right-0 mt-2 w-40 text-right backdrop-blur-xs border border-[var(--gold-crayola)] shadow-lg z-50 transition-all duration-300 transform origin-top ${dropdownOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
                                        }`}
                                >
                                    <div className="px-4 py-2 text-[var(--gold-crayola)] font-semibold border-b border-[var(--gold-crayola)]">
                                        {user.displayName || "Username"}
                                    </div>
                                    <Link
                                        to="/dashboard"
                                        className="block px-4 py-2 text-sm text-white border-b border-[#e4c59050] hover:bg-[var(--gold-crayola)] hover:text-[var(--smoky-black-1)] transition"
                                        onClick={() => setDropdownOpen(false)}
                                    >
                                        Dashboard
                                    </Link>
                                    <button
                                        onClick={() => {
                                            logOut().then(() => {
                                                setDropdownOpen(false);
                                                navigate("/");
                                            });
                                        }}
                                        className="w-full text-left px-4 py-2 text-sm text-white hover:bg-[var(--gold-crayola)] hover:text-[var(--smoky-black-1)] transition cursor-pointer flex justify-end"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <Link to='/login'>
                                <button className="border border-[var(--gold-crayola)] text-[var(--gold-crayola)] px-8 py-2 uppercase text-sm font-medium tracking-wider hover:bg-[var(--gold-crayola)] hover:text-[var(--smoky-black-1)] transition cursor-pointer">
                                    Join Us
                                </button>
                            </Link>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <button className="lg:hidden text-[var(--gold-crayola)] text-2xl cursor-pointer" onClick={() => setNavOpen(true)}>
                        <FaBars />
                    </button>
                </div>

                {/* Mobile Sidebar */}
                <div className={`fixed top-0 left-0 h-full w-72 bg-[var(--smoky-black-1)] z-50 transform transition-transform duration-500 
          ${navOpen ? "translate-x-0" : "-translate-x-full"}`}>
                    <div className="flex justify-between items-center p-6">
                        <Link to="/" onClick={() => setNavOpen(false)}>
                            <div className="flex items-center space-x-2">
                                <img src={logo} alt="HostelEase" className="w-10 h-10" />
                                <h1 className="text-xl font-semibold tracking-wider text-[var(--gold-crayola)]">HostelEase</h1>
                            </div>
                        </Link>
                        <button className="text-lg text-white cursor-pointer hover:scale-110" onClick={() => setNavOpen(false)}>
                            <FaTimes />
                        </button>
                    </div>

                    {user ? (
                        <div className="flex flex-col items-center space-y-1 mt-4">
                            <img
                                src={user.photoURL || "https://i.ibb.co/sqD4KfK/avatar.png"}
                                alt="Profile"
                                className="w-18 h-18 rounded-full border-2 border-[var(--gold-crayola)] mb-2"
                            />
                            <h3 className="text-[var(--gold-crayola)] font-semibold text-lg tracking-wide">{user.displayName || "Username"}</h3>
                            <Link
                                to="/dashboard"
                                className="text-sm text-white font-medium hover:text-[var(--gold-crayola)] hover:underline mb-2"
                                onClick={() => setNavOpen(false)}
                            >
                                Go to Dashboard
                            </Link>
                            <button
                                onClick={() => {
                                    logOut().then(() => {
                                        setNavOpen(false);
                                        navigate("/");
                                    });
                                }}
                                className="px-3 py-1.5 text-xs font-medium border border-[var(--gold-crayola)] text-[var(--gold-crayola)] rounded hover:bg-[var(--gold-crayola)] hover:text-[var(--smoky-black-1)] transition cursor-pointer"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className="flex justify-center mt-6">
                            <Link to='/login'>
                                <button className="border border-[var(--gold-crayola)] text-[var(--gold-crayola)] px-6 py-2 uppercase text-xs font-medium tracking-wider hover:bg-[var(--gold-crayola)] hover:text-[var(--smoky-black-1)] transition cursor-pointer">
                                    Join Us
                                </button>
                            </Link>
                        </div>
                    )}

                    <ul className="mt-10 space-y-6 px-6">
                        {links.map(link => (
                            <li key={link.name}>
                                <NavLink
                                    to={link.path}
                                    className={({ isActive }) =>
                                        `block uppercase text-sm tracking-wide pb-2 border-b border-[var(--white-alpha-20)] transition
                     ${isActive ? "text-[var(--gold-crayola)]" : "text-white hover:text-[var(--gold-crayola)]"}`
                                    }
                                    onClick={() => setNavOpen(false)}
                                >
                                    {link.name}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    <div className="text-center mt-10 pt-5">
                        <h3 className="uppercase text-lg tracking-wider font-bold text-[var(--gold-crayola)]">Visit Us</h3>
                        <p className="text-[var(--quick-silver)] text-sm mt-2">
                            University Rd, Campus City, BD 1212
                        </p>
                        <p className="text-[var(--quick-silver)] text-sm mt-2">Open: 8.00 am - 10.00 pm</p>

                    </div>

                    <div className="flex justify-center gap-2 my-6"> <span className="separator"></span><span className="separator"></span><span className="separator"></span></div>

                    <div className="text-center">
                        <h3 className="text-xl tracking-wide font-bold text-[var(--gold-crayola)]">Book a Seat</h3>
                        <p className="text-[var(--quick-silver)] mt-3 hover:underline">+880 123 456 789</p>
                        <a href="mailto:info@hostelease.com" className="text-[var(--gold-crayola)] mt-1 inline-block hover:underline">
                            info@hostelease.com
                        </a>
                    </div>
                </div>

                {navOpen && (
                    <div
                        className="fixed inset-0 bg-[var(--black-alpha-80)] z-40 transition-opacity duration-300"
                        onClick={() => setNavOpen(false)}
                    ></div>
                )}
            </header>
        </>
    );
};

export default Navbar;
