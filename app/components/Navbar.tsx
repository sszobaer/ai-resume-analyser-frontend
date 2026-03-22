import React from 'react';
import Link from 'next/link';

const Navbar = () => {
    return (
        <header className="bg-gray-900 text-gray-100 shadow-md">
            <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
                {/* Logo / Brand */}
                <Link href="/" className="text-2xl font-bold text-white hover:text-purple-500 transition-colors">
                    AuroraX
                </Link>

                {/* Navigation */}
                <nav className="flex items-center gap-6">
                    <Link
                        href="/"
                        className="text-gray-300 hover:text-purple-500 transition-colors font-medium"
                    >
                        Home
                    </Link>

                    <Link
                        href="/analysis/user"
                        className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-lg text-white font-semibold hover:scale-105 transition-transform shadow-lg"
                    >
                        Analyze
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
