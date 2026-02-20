"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const pathname = usePathname();

    const isTicket = pathname === "/ticket";

    return (
        <nav className="bg-[#21142D] text-white fixed w-full z-50">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <Image
                        src="/images/logo-pradipta.jpg"
                        alt="Logo Pradipta"
                        width={40}
                        height={40}
                        className="rounded-full object-cover"
                    />
                    <span className="text-white/40 font-light text-xl">×</span>
                    <div className="w-10 h-10 relative">
                        <Image
                            src="/images/vohisma.png"
                            alt="Logo Vohisma"
                            fill
                            className="object-contain"
                        />
                    </div>
                </div>

                {/* Hamburger (Mobile Only) */}
                <button
                    id="menu-btn"
                    className="md:hidden focus:outline-none"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-7 w-7"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 6h16M4 12h16M4 18h16"
                        />
                    </svg>
                </button>

                {/* Desktop Menu */}
                <div className="hidden md:flex gap-8 text-sm">
                    <Link href="/" className="hover:text-purple-400">
                        Home
                    </Link>
                    <Link href="/#contact" className="hover:text-purple-400">
                        Contact
                    </Link>
                    <Link href="#" className="hover:text-purple-400">
                        Blog
                    </Link>
                    <Link
                        href="/ticket"
                        className={
                            isTicket
                                ? "text-purple-400 font-semibold"
                                : "hover:text-purple-400"
                        }
                    >
                        Ticket
                    </Link>
                </div>
            </div>

            {/* Mobile Dropdown */}
            <div
                className={`${mobileOpen ? "flex" : "hidden"
                    } md:hidden flex-col bg-purple-900 px-6 pb-6 space-y-4 text-sm`}
            >
                <Link href="/" className="hover:text-purple-300">
                    Home
                </Link>
                <Link href="/#contact" className="hover:text-purple-300">
                    Contact
                </Link>
                <Link href="#" className="hover:text-purple-300">
                    Blog
                </Link>
                <Link
                    href="/ticket"
                    className={
                        isTicket
                            ? "text-purple-400 font-semibold"
                            : "hover:text-purple-300"
                    }
                >
                    Ticket
                </Link>
            </div>
        </nav>
    );
}
