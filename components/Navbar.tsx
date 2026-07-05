"use client";

import React, { useState, useEffect, useRef } from "react";
import Menu from "./Menu";
import Link from "next/link";
import CartIcon from "./CartIcon";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import { User, Package, LogOut, Phone } from "lucide-react";

const Navbar = () => {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const navLinks = [
    { name: "Homepage", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="h-16 text-red-500 p-4 flex items-center justify-between border-b-2 border-b-red-500 uppercase md:h-24 lg:px-20 xl:px-40 relative z-30 bg-white shadow-sm">
      {/* LEFT LINKS (NORMAL HIERARCHY) */}
      <div className="hidden md:flex gap-6 lg:gap-8 flex-1 text-sm lg:text-base">
        {navLinks.map((link) => {
          const isActive = pathname === link.path;
          return (
            <Link
              key={link.name}
              href={link.path}
              className={`transition-all duration-200 hover:text-red-500 font-medium ${
                isActive
                  ? "text-red-500 font-bold border-b-2 border-red-500 pb-1"
                  : "text-gray-600 pb-1 border-b-2 border-transparent"
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </div>

      {/* LOGO (STRONG BRAND RED) */}
      <div className="text-xl md:text-2xl font-extrabold flex-1 md:text-center tracking-wider text-red-500">
        <Link href="/" className="hover:opacity-85 transition-opacity">
          Massimo
        </Link>
      </div>

      {/* MOBILE MENU */}
      <div className="md:hidden flex items-center gap-4">
        <CartIcon />
        <Menu />
      </div>

      {/* RIGHT LINKS & CONTROLS */}
      <div className="hidden md:flex gap-6 items-center justify-end flex-1 text-sm lg:text-base font-semibold">
        {/* Telephone: subtle text styling with icon */}
        <div className="hidden xl:flex items-center gap-2 cursor-pointer bg-orange-100/50 hover:bg-orange-100 transition-colors duration-200 px-3.5 py-1.5 rounded-full text-red-600 border border-orange-200/60 font-bold text-xs">
          <Phone className="w-3.5 h-3.5" />
          <span>123 456 78</span>
        </div>

        {/* Shopping Cart Icon (Modern badge design) */}
        <div className="hover:scale-105 transition-transform duration-200">
          <CartIcon />
        </div>

        {/* User Account / Login Section */}
        {status === "authenticated" ? (
          <div className="relative" ref={dropdownRef}>
            {/* User Avatar Selector */}
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center justify-center focus:outline-none cursor-pointer transition-transform duration-200 active:scale-95"
              aria-label="User menu"
            >
              {session.user?.image ? (
                <div className="relative w-9 h-9 rounded-full overflow-hidden border-2 border-red-100 hover:border-red-500 transition-colors duration-200">
                  <Image
                    src={session.user.image}
                    alt={session.user.name || "User profile"}
                    fill
                    className="object-cover"
                    sizes="36px"
                  />
                </div>
              ) : (
                <div className="w-9 h-9 rounded-full bg-red-50 hover:bg-red-100 border border-red-200 text-red-500 flex items-center justify-center transition-colors duration-200">
                  <User className="w-4.5 h-4.5" />
                </div>
              )}
            </button>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute right-0 mt-2.5 w-48 bg-white border border-gray-100 rounded-xl shadow-xl py-2 z-50 animate-fadeIn normal-case">
                {/* User Info Header */}
                <div className="px-4 py-2 border-b border-gray-50 flex flex-col mb-1.5">
                  <span className="text-xs font-extrabold text-gray-800 truncate">
                    {session.user?.name || "Welcome!"}
                  </span>
                  <span className="text-[10px] text-gray-400 truncate">
                    {session.user?.email || ""}
                  </span>
                </div>

                {/* My Orders link */}
                <Link
                  href="/orders"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-500 transition-colors duration-150"
                >
                  <Package className="w-4 h-4 text-gray-400 group-hover:text-red-500" />
                  <span>My Orders</span>
                </Link>

                <div className="border-t border-gray-50 my-1.5" />

                {/* Logout Button */}
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    signOut({ callbackUrl: "/" });
                  }}
                  className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors duration-150 font-semibold cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            href="/login"
            className="text-gray-600 hover:text-red-500 transition-colors duration-200 pb-1 border-b-2 border-transparent"
          >
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;