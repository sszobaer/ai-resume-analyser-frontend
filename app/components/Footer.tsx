import React from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 py-16">
            <div className="max-w-6xl mx-auto px-4">
                {/* Top section */}
                <div className="grid md:grid-cols-4 gap-8 mb-12">
                    {/* Brand & Description */}
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-4">AuroraX</h2>
                        <p className="text-gray-400">
                            Helping you optimize your resume and land your dream job with AI-powered insights.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-purple-500 transition-colors">Home</a></li>
                            <li><a href="#" className="hover:text-purple-500 transition-colors">About</a></li>
                            <li><a href="#" className="hover:text-purple-500 transition-colors">Features</a></li>
                            <li><a href="#" className="hover:text-purple-500 transition-colors">Pricing</a></li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="text-xl font-semibold text-white mb-4">Resources</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-purple-500 transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-purple-500 transition-colors">Support</a></li>
                            <li><a href="#" className="hover:text-purple-500 transition-colors">FAQ</a></li>
                            <li><a href="#" className="hover:text-purple-500 transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-xl font-semibold text-white mb-4">Subscribe</h3>
                        <p className="text-gray-400 mb-4">Get updates about new features and AI insights directly in your inbox.</p>
                        <form className="flex flex-col sm:flex-row gap-2">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="px-4 py-2 rounded-lg w-full sm:w-auto focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900"
                            />
                            <button
                                type="submit"
                                className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-lg hover:scale-105 transition-transform text-white font-semibold"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom section */}
                <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-800 pt-6">
                    <p className="text-gray-500 text-sm mb-4 md:mb-0">
                        &copy; {new Date().getFullYear()} AuroraX. All rights reserved.
                    </p>

                    <div className="flex gap-4 text-gray-400">
                        <a href="#" className="hover:text-purple-500 transition-colors"><FaFacebookF /></a>
                        <a href="#" className="hover:text-purple-500 transition-colors"><FaTwitter /></a>
                        <a href="#" className="hover:text-purple-500 transition-colors"><FaLinkedinIn /></a>
                        <a href="#" className="hover:text-purple-500 transition-colors"><FaInstagram /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
