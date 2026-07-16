"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CartIcon from "./CartIcon";
import { useSession, signOut } from "next-auth/react";

const links = [
  { id: 1, title: "Homepage", url: "/" },
  { id: 2, title: "Menu", url: "/menu" },
  { id: 3, title: "Contact", url: "/contact" },
];

const Menu = () => {
  const [open, setOpen] = useState(false);
  const { data: session, status } = useSession();

  return (
    <div>
      {/* HAMBURGER ICON */}
      <Image
        src={open ? "/close.png" : "/open.png"}
        alt=""
        width={20}
        height={20}
        onClick={() => setOpen(!open)}
        className="cursor-pointer transition-transform active:scale-90"
      />
      {open && (
        <div className="bg-red-500 text-white absolute left-0 top-12 md:top-24 w-full h-[calc(100vh-3rem)] md:h-[calc(100vh-6rem)] flex flex-col gap-8 items-center justify-center text-3xl z-40 shadow-2xl transition-all duration-300">
          {links.map((item) => (
            <Link href={item.url} key={item.id} onClick={() => setOpen(false)} className="hover:text-red-200 transition-colors font-bold uppercase tracking-wider text-2xl">
              {item.title}
            </Link>
          ))}

          {status === "authenticated" ? (
            <>
              <Link href="/orders" onClick={() => setOpen(false)} className="hover:text-red-200 transition-colors font-bold uppercase tracking-wider text-2xl">
                My Orders
              </Link>
              <button
                onClick={() => {
                  setOpen(false);
                  signOut({ callbackUrl: "/" });
                }}
                className="text-white hover:text-red-200 transition-colors cursor-pointer uppercase font-bold text-2xl border-none bg-transparent outline-none tracking-wider"
              >
                Logout
              </button>
            </>
          ) : (
            <Link href="/login" onClick={() => setOpen(false)} className="hover:text-red-200 transition-colors font-bold uppercase tracking-wider text-2xl">
              Login
            </Link>
          )}

          <div onClick={() => setOpen(false)} className="mt-4 scale-125 hover:scale-130 transition-transform">
            <CartIcon />
          </div>
        </div>
      )}
    </div>
  );
};

export default Menu;