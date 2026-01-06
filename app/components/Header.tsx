"use client";

import React, { useState, useEffect } from "react";
import Navbar from "./subc/Navbar";

export default function Header() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 50) {
        setIsAtTop(true);
        setIsVisible(true);
        setLastScrollY(currentScrollY);
        return;
      }

      setIsAtTop(false);

      if (Math.abs(currentScrollY - lastScrollY) < 5) return;

      if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header id=""
      className={`py-4 z-50 w-full fixed transition-transform font-mono duration-300 bg-white  ${isAtTop ? "text-roxop bg-Darkgray/20 backdrop-blur-2xl" : "bg-white text-roxop"
        } ${isVisible ? "translate-y-0" : "-translate-y-full"}`}>
      <div className="maxW flex flex-row justify-between gap-y-2 items-center">
        <div>
          <a className="text-3xl uppercase font-handlee font-black text-roxop" href="/">
            4LifeKIDS
          </a>
        </div>
        <Navbar />
      </div>
    </header>
  );
}