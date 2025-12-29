"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const textColorClass = scrolled ? "text-[#B8860B]" : "text-white";
    const hoverColorClass = scrolled ? "hover:text-[#916b06]" : "hover:text-gray-200";

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled
                ? "bg-white/90 backdrop-blur-md shadow-sm py-4"
                : "bg-transparent py-6"
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link href="/" className={`flex flex-col items-center group ${textColorClass} transition-colors`}>
                    <div className="flex items-center space-x-3 mb-1">
                        {/* Logo */}
                        <div className="relative w-10 h-10 md:w-12 md:h-12">
                            <Image
                                src="/gpib_logo.svg"
                                alt="Logo GPIB"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <div className="flex flex-col items-center justify-center leading-tight ml-2">
                            <span className="text-sm md:text-base font-bold tracking-widest uppercase">GPIB IMMANUEL</span>
                            <span className="text-xs md:text-sm font-normal tracking-[0.3em] uppercase">MOJOKERTO</span>
                        </div>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className={`hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide ${textColorClass}`}>
                    <Link href="/" className={`${hoverColorClass} transition-colors`}>BERANDA</Link>

                    <div className="relative group h-full flex items-center">
                        <button className={`${hoverColorClass} transition-colors flex items-center h-full uppercase`}>
                            Unit Komisioner
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3 ml-1">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                            </svg>
                        </button>

                        {/* Mega Menu Dropdown */}
                        <div className="absolute left-1/2 -translate-x-1/2 top-full mt-4 w-[500px] bg-white text-black shadow-xl rounded-sm opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top p-6 grid grid-cols-2 gap-8 border-t-2 border-[#B8860B] z-[60]">
                            {/* Invisible bridge to prevent pointer events loss */}
                            <div className="absolute -top-4 left-0 w-full h-4 bg-transparent"></div>

                            {/* PELKAT Column */}
                            <div>
                                <h4 className="font-bold text-gray-800 mb-4 border-b pb-2 uppercase text-xs tracking-wider">Pelkat</h4>
                                <ul className="space-y-2 text-sm text-gray-600">
                                    <li><Link href="/unit-komisioner/pelkat-pa" className="hover:text-[#B8860B] block">Pelkat PA</Link></li>
                                    <li><Link href="/unit-komisioner/pelkat-pt" className="hover:text-[#B8860B] block">Pelkat PT</Link></li>
                                    <li><Link href="/unit-komisioner/pelkat-gp" className="hover:text-[#B8860B] block">Pelkat GP</Link></li>
                                    <li><Link href="/unit-komisioner/pelkat-pkp" className="hover:text-[#B8860B] block">Pelkat PKP</Link></li>
                                    <li><Link href="/unit-komisioner/pelkat-pkb" className="hover:text-[#B8860B] block">Pelkat PKB</Link></li>
                                    <li><Link href="/unit-komisioner/pelkat-pklu" className="hover:text-[#B8860B] block">Pelkat PKLU</Link></li>
                                </ul>
                            </div>

                            {/* KOMISI Column */}
                            <div>
                                <h4 className="font-bold text-gray-800 mb-4 border-b pb-2 uppercase text-xs tracking-wider">Komisi</h4>
                                <ul className="space-y-2 text-sm text-gray-600">
                                    <li><Link href="/unit-komisioner/teologi-persidangan" className="hover:text-[#B8860B] block">Teologi & Persidangan</Link></li>
                                    <li><Link href="/unit-komisioner/pelayanan-kesaksian" className="hover:text-[#B8860B] block">Pelayanan & Kesaksian</Link></li>
                                    <li><Link href="/unit-komisioner/germasa" className="hover:text-[#B8860B] block">Germasa</Link></li>
                                    <li><Link href="/unit-komisioner/ppsdi-ppk" className="hover:text-[#B8860B] block">PPSDI - PPK</Link></li>
                                    <li><Link href="/unit-komisioner/peg" className="hover:text-[#B8860B] block">PEG</Link></li>
                                    <li><Link href="/unit-komisioner/inforkom-litbang" className="hover:text-[#B8860B] block">Inforkom - Litbang</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <Link href="/ibadah" className={`${hoverColorClass} transition-colors`}>IBADAH</Link>
                    <Link href="/berita-dan-artikel" className={`${hoverColorClass} transition-colors`}>BERITA DAN ARTIKEL</Link>
                    <Link href="/galeri" className={`${hoverColorClass} transition-colors`}>GALERI</Link>
                    <Link href="/kontak" className={`${hoverColorClass} transition-colors`}>KONTAK</Link>
                </div>

                {/* Mobile Menu Button (Placeholder) */}
                <button className={`md:hidden ${textColorClass}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    </svg>
                </button>
            </div>
        </nav>
    );
}
