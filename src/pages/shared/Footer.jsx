import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-[var(--smoky-black-1)] text-[var(--quick-silver)] pt-16 pb-8 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">

                {/* About */}
                <div>
                    <h3 className="text-[var(--gold-crayola)] tracking-wide text-2xl mb-4">HostelEase</h3>
                    <p className="text-sm leading-relaxed mb-4">
                        Experience comfortable living with exquisite meals and exceptional service. Your second home awaits.
                    </p>
                    <div className="flex space-x-4 mt-6">
                        <a href="#" className="text-lg hover:text-[var(--gold-crayola)] transition"><FaFacebookF /></a>
                        <a href="#" className="text-lg hover:text-[var(--gold-crayola)] transition"><FaTwitter /></a>
                        <a href="#" className="text-lg hover:text-[var(--gold-crayola)] transition"><FaInstagram /></a>
                    </div>
                </div>

                {/* Contact Info */}
                <div>
                    <h4 className="text-lg font-semibold text-[var(--gold-crayola)] mb-6">Contact Us</h4>
                    <ul className="space-y-4 text-sm">
                        <li className="flex items-center space-x-3">
                            <FaPhoneAlt className="text-[var(--gold-crayola)]" />
                            <span>+880 123 456 789</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <FaEnvelope className="text-[var(--gold-crayola)]" />
                            <span>info@hostelease.com</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <FaMapMarkerAlt className="text-[var(--gold-crayola)]" />
                            <span>University Rd, Campus City, BD 1212</span>
                        </li>
                    </ul>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-lg font-semibold text-[var(--gold-crayola)] mb-6">Quick Links</h4>
                    <ul className="space-y-3 text-sm">
                        <li><a href="/" className="hover:text-[var(--gold-crayola)] transition">Home</a></li>
                        <li><a href="/about" className="hover:text-[var(--gold-crayola)] transition">About Us</a></li>
                        <li><a href="/upcoming-meals" className="hover:text-[var(--gold-crayola)] transition">Upcoming Meals</a></li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-[var(--white-alpha-20)] mt-12 pt-6 text-center text-sm text-[var(--quick-silver)]">
                &copy; {new Date().getFullYear()} HostelEase. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
