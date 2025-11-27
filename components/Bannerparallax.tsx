'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import Link from "next/link";

const BannerParallax = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        const element = document.getElementById('banner-parallax');
        if (element) observer.observe(element);

        return () => {
            if (element) observer.unobserve(element);
        };
    }, []);

    return (
        <section
            id="banner-parallax"
            className="relative h-[70vh] md:h-[70vh] flex items-center justify-center overflow-hidden"
            style={{
                backgroundImage: "url('/images/banner_img.jpg')",
                backgroundAttachment: 'fixed',
                backgroundPosition: 'center',
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat'
            }}
        >
            {/* Overlay élégant */}
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/30" />

            {/* Contenu */}
            <div className="relative z-10 text-center px-6 md:px-12 max-w-4xl mx-auto">

                {/* Ligne décorative supérieure */}
                <div className={`w-16 h-px bg-white/40 mx-auto mb-8 transition-all duration-1000 ${
                    isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                }`} />

                {/* Titre */}
                <h2 className={`text-4xl md:text-4xl lg:text-5xl font-light text-white mb-6 tracking-wide transition-all duration-1000 delay-200 ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}>
                    L'Élégance à Portée de Main
                </h2>

                {/* Sous-titre */}
                <p className={`text-base md:text-lg text-white/80 mb-10 max-w-2xl mx-auto font-light tracking-wide transition-all duration-1000 delay-400 ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}>
                    Découvrez notre collection exclusive conçue pour sublimer votre style avec raffinement et authenticité
                </p>

                {/* Bouton */}
                <div className={`transition-all duration-1000 delay-600 ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}>
                    <Link href="/products" className="group relative inline-flex items-center gap-3 px-10 py-4 border-2 border-white rounded-full text-white hover:bg-white hover:text-black transition-all duration-500 overflow-hidden">
                        <span className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                        <span className="relative z-10 text-sm tracking-widest uppercase font-light">
                            Découvrir nos produits
                        </span>
                        <ArrowRight
                            size={20}
                            className="relative z-10 group-hover:translate-x-1 transition-transform duration-300"
                        />
                    </Link>
                </div>

                {/* Ligne décorative inférieure */}
                <div className={`w-16 h-px bg-white/40 mx-auto mt-8 transition-all duration-1000 delay-800 ${
                    isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                }`} />
            </div>
        </section>
    );
};

export default BannerParallax;