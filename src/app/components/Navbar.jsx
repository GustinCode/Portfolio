"use client";
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import NavLink from './NavLink'
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import MenuOverlay from './MenuOverlay';
import navLinks from "../data/navLinks"

const Navbar = () => {
    const [navbarOpen, setNavbarOpen] = useState(false);
    const [activeHash, setActiveHash] = useState("");

    useEffect(() => {
        const sectionIds = navLinks
            .map((link) => link.path?.replace(/^#/, ""))
            .filter(Boolean);

        const elements = sectionIds
            .map((id) => document.getElementById(id))
            .filter(Boolean);

        if (elements.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                if (visible.length > 0) {
                    setActiveHash(`#${visible[0].target.id}`);
                }
            },
            { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4] }
        );

        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <nav className='fixed top-0 right-0 left-0 z-30 border-b border-white/10 bg-[#08080a]/80 backdrop-blur-md'>
            <div className="container mx-auto max-w-6xl flex items-center justify-between px-6 py-3.5">
                <Link
                    href="/"
                    onClick={() => setActiveHash("")}
                    className='flex items-center gap-2.5 group'
                >
                    <Image
                        src="/images/reversed-logo.svg"
                        alt="Gustavo Henrique logo"
                        width={38}
                        height={38}
                        className='opacity-90 group-hover:opacity-100 transition-opacity'
                    />
                    <span className='hidden sm:inline-block text-sm font-semibold tracking-tight text-zinc-200 group-hover:text-white transition-colors'>
                        Gustavo Henrique
                    </span>
                </Link>

                <div className="mobile-menu block md:hidden">
                    <button
                        type="button"
                        aria-label={navbarOpen ? "Close navigation menu" : "Open navigation menu"}
                        onClick={() => setNavbarOpen((prev) => !prev)}
                        className='flex items-center p-2 rounded-lg border border-white/15 text-zinc-300 hover:text-white hover:border-white/30 transition-colors'
                    >
                        {!navbarOpen ? (
                            <Bars3Icon className='h-5 w-5' />
                        ) : (
                            <XMarkIcon className='h-5 w-5' />
                        )}
                    </button>
                </div>

                <div className='menu hidden md:block md:w-auto' id='navbar'>
                    <ul className='flex items-center md:flex-row md:space-x-8'>
                        {navLinks.map((link, index) => (
                            <li key={index}>
                                <NavLink
                                    href={link.path}
                                    title={link.title}
                                    isActive={activeHash === link.path}
                                />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            {navbarOpen ? (
                <MenuOverlay links={navLinks} onClose={() => setNavbarOpen(false)} />
            ) : null}
        </nav>
    )
}

export default Navbar
