'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Navbar from './Navbar';
import Link from "next/link";

const Header = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        // Animation d'entrée
        setIsVisible(true);

        // Parallax effect
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className="h-screen max-h-screen text-white relative overflow-hidden flex flex-col bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: "url('/images/header.jpg')"
            }}
        >
            {/* Overlay avec dégradé sophistiqué - AJOUT DE pointer-events-none */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/70 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />

            {/* Éléments décoratifs animés */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Grid pattern subtil */}
                <div
                    className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage: `
                            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                        `,
                        backgroundSize: '50px 50px'
                    }}
                />
            </div>

            {/* Navbar */}
                <Navbar />


            {/* Hero Section */}
            <div className="relative z-10 flex-1 px-6 md:px-12 lg:px-16 py-8 md:py-12 flex items-center">
                <div className="max-w-8xl mx-auto w-full">
                    <div className="space-y-8 lg:space-y-12 max-w-3xl">

                        {/* Badge animé */}
                        <div className={`transform transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-sm tracking-wider">
                                <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                                Nouvelle collection 2025
                            </span>
                        </div>

                        {/* Titre avec effet */}
                        <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light leading-tight tracking-tight">
                                <span className="inline-block">
                                    Delve
                                </span>
                                <br />
                                <span className="italic bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent inline-block">
                                    Timeless
                                </span>
                                <br />
                                <span className="inline-block">
                                    Elegance
                                </span>
                            </h1>
                        </div>

                        {/* Boutons */}
                        <div className={`flex flex-wrap gap-4 transform transition-all duration-1000 delay-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                            <Link
                                href="/products"
                                className="group relative px-8 py-4 border-2 border-white rounded-full hover:bg-white hover:text-black transition-all duration-300 w-fit overflow-hidden cursor-pointer inline-flex items-center"
                            >
                                <span className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                                <span className="relative z-10 flex items-center gap-3">
        <span className="text-sm tracking-widest font-medium">Voir nos produits</span>
        <ArrowRight
            size={20}
            className="group-hover:translate-x-1 transition-transform duration-300 shrink-0"
        />
    </span>
                            </Link>

                            <Link href="#collection" className="group px-8 py-4 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 w-fit border border-white/20 cursor-pointer">
                                <span className="text-sm tracking-widest font-medium">Voir la nouvelle collection</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-20 transform transition-all duration-1000 delay-1200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                <div className="flex flex-col items-center gap-2 animate-bounce">
                    <span className="text-xs tracking-widest text-gray-300">Scroll</span>
                    <ChevronDown size={20} className="text-white" />
                </div>
            </div>
        </header>
    );
};

export default Header;