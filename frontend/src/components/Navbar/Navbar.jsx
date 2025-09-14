import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaGripLines } from "react-icons/fa";

const Navbar = () => {
  const links = [
    {
      title: "Home",
      link: "/",
    },
    {
      title: "All Books",
      link: "/all-books",
    },
    {
      title: "Cart",
      link: "/cart",
    },
    {
      title: "Profile",
      link: "/profile",
    },
  ];

  const [MobileNav, setMobileNav] = useState("hidden");

  return (
    <>
      {/* Navbar Section */}
      <nav className="z-50 relative flex bg-zinc-800 text-white px-4 py-2 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            className="h-10 m-4"
            src="https://png.pngtree.com/png-clipart/20221231/original/pngtree-isolated-cute-book-illustration-with-plants-png-image_8838339.png"
            alt="logo"
          />
          <h1 className="text-2xl font-semibold">BookHeaven</h1>
        </Link>

        {/* Desktop Links */}
        <div className="nav-links-bookheaven block md:flex items-center gap-4">
          <div className="hidden md:flex gap-4">
            {links.map((items, i) => (
              <Link
                to={items.link}
                className="hover:text-blue-500 transition-all duration-300"
                key={i}
              >
                {items.title}
              </Link>
            ))}
          </div>

          {/* Login / Signup Buttons */}
          <div className="hidden md:flex gap-4">
            <Link
              to="/LogIn"
              className="px-4 py-1 border-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
            >
              LogIn
            </Link>
            <Link
              to="/SignUp"
              className="px-4 py-1 bg-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
            >
              SignUp
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className=" block md:hidden text-white text-2xl hover:text-zinc-400"
            onClick={() =>
              MobileNav === "hidden" 
                ? setMobileNav("block")
               : setMobileNav("hidden")
              } 
              >
            <FaGripLines />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={` ${MobileNav} bg-zinc-800 h-screen absolute top-0 left-0 w-full z-40 flex flex-col items-center justify-center`}
      >
        {links.map((items, i) => (
          <Link
            to={items.link}
            className={` ${MobileNav} text-white text-4xl mb-8 font-semibold hover:text-blue-500 transition-all duration-300`}
            key={i}
        onClick={() =>
              MobileNav === "hidden" 
                ? setMobileNav("block")
               : setMobileNav("hidden")
              } 

          >
            {items.title}
          </Link>
        ))}

        <Link
          to="/LogIn"
          className={` ${MobileNav} px-8 mb-8 text-3xl font-semibold py-2 border-blue-500 rounded text-white hover:bg-white hover:text-zinc-800 transition-all duration-300`}
          onClick={() => setMobileNav("hidden")}
        >
          LogIn
        </Link>
        <Link
          to="/SignUp"
          className={` ${MobileNav} px-8 mb-8 text-3xl font-semibold py-2 bg-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300`}
          onClick={() => setMobileNav("hidden")}
        >
          SignUp
        </Link>
      </div>
    </>
  );
};

export default Navbar;

