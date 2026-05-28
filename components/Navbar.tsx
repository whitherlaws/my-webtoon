"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [showNavbar, setShowNavbar] = useState(true);

  const lastScrollY = useRef(0);
  const hideTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // always show near top
      if (currentScrollY < 10) {
        setShowNavbar(true);
      }
      // scrolling down
      else if (currentScrollY > lastScrollY.current) {
        setShowNavbar(false);
      }
      // scrolling up
      else {
        setShowNavbar(true);
      }

      lastScrollY.current = currentScrollY;
    };

    const showNavbarTemporarily = () => {
      setShowNavbar(true);

      // clear previous timer
      if (hideTimeout.current) {
        clearTimeout(hideTimeout.current);
      }

      // auto hide again after 2 sec
      hideTimeout.current = setTimeout(() => {
        if (window.scrollY > 50) {
          setShowNavbar(false);
        }
      }, 2000);
    };

    window.addEventListener("scroll", handleScroll);

    // tap/click screen
    window.addEventListener("click", showNavbarTemporarily);

    // mobile touch
    window.addEventListener("touchstart", showNavbarTemporarily);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("click", showNavbarTemporarily);
      window.removeEventListener("touchstart", showNavbarTemporarily);

      if (hideTimeout.current) {
        clearTimeout(hideTimeout.current);
      }
    };
  }, []);

  return (
    <nav
      className={`
        fixed top-0 left-0 w-full z-50
        transition-transform duration-500 ease-in-out
        backdrop-blur-md
        bg-black/40
        border-b border-white/10
        ${showNavbar ? "translate-y-0" : "-translate-y-full"}
      `}
    >
      <div className="px-8">
        <div
          className="
            mx-auto
            flex items-center
            justify-between
            md:justify-center
            md:gap-16
            max-w-5xl
            h-20
          "
        >
          <Link href="https://canva.link/1gxhsc6vknsghnd">
            <button className="text-white text-lg font-bold cursor-pointer p-2 rounded-md hover:bg-white/10 transition-colors border-2 border-white">
              Portfolio
            </button>
          </Link>
          <Link href="https://whither.carrd.co/">
            <button className="text-white text-lg font-bold cursor-pointer p-2 rounded-md hover:bg-white/10 transition-colors border-2 border-white">
              Carrd
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
