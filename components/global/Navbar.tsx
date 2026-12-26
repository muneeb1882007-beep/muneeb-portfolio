import Link from "next/link";
import React from "react";
import { Link as ScrollLink } from "react-scroll";
import { routes } from "@/data/global";

function Navbar({ currentPage }) {
  return (
    <nav className="flex items-center justify-between">
      <li className="list-none font-bold text-lg cursor-pointer">
        <Link href="/">
          <span className="font-black text-xl flex items-center">
            <img
  className="mr-2 w-10 h-10 rounded-full object-cover object-top border-2 border-fun-pink"
  src="/static/logos/avatar.jpeg"
  width="40"
  height="40"
  alt="Muneeb Ul Rehman"
/>
            {"Muneeb Ul Rehman".split("").map((letter, index) => {
  return (
    <span key={index} className="hover:text-fun-pink">
      {letter}
    </span>
  );
})}
          </span>
        </Link>
      </li>
      <ul className="flex items-center space-x-10">
        {routes.map((item, index) => {
          return (
            <li
              key={index}
              className={`list-none text-white ${
                currentPage === item.title
                  ? "opacity-100"
                  : "opacity-40 hover:opacity-100 transition-opacity"
              }`}
            >
              <Link href={item.path}>{item.title}</Link>
            </li>
          );
        })}
        <li className="list-none text-white opacity-40 hover:opacity-100 transition-opacity">
          {currentPage === "Home" ? (
            <ScrollLink
              to="contact"
              spy={true}
              smooth={true}
              offset={-30}
              duration={500}
              className="cursor-pointer"
            >
              Contact
            </ScrollLink>
          ) : (
            <Link href="/#contact">Contact</Link>
          )}
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
