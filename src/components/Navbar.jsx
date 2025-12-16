import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-sruBlue text-white shadow">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-xl font-semibold">
          CampusGo SRU
        </Link>

        {/* Menu */}
        <div className="flex items-center gap-6 text-sm font-medium">

          <Link
            to="/"
            className="hover:text-sruLight transition"
          >
            Home
          </Link>

          <Link
            to="/navigation"
            className="hover:text-sruLight transition"
          >
            Navigation
          </Link>

         <Link to="/compare">Indoor</Link>


          <Link
            to="/contact"
            className="hover:text-sruLight transition"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
