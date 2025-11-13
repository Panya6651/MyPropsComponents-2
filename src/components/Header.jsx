import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-black to-purple-500 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-white">มั่ว SHOP</h1>
          </div>

          <nav aria-label="Main navigation">
            <ul className="flex space-x-6">
              <li>
                <Link
                  to="/"
                  className="text-white hover:text-sky-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sky-300 rounded"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-white hover:text-sky-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sky-300 rounded"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/service"
                  className="text-white hover:text-sky-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sky-300 rounded"
                >
                  Service
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-white hover:text-sky-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sky-300 rounded"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
