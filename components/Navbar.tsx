'use client';

import React, { useState, useEffect } from 'react';
import { Instagram, Facebook, Twitter, X } from 'lucide-react';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const menuItems = [
        { name: 'Accueil', href: '#home' },
        { name: 'Collections', href: '#collection' },
        { name: 'Notre Histoire', href: '#about' },
        { name: 'Contact', href: '/contact' }
    ];

    const socialLinks = [
        { name: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
        { name: 'Facebook', icon: Facebook, href: 'https://facebook.com' },
        { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' }
    ];

    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMenuOpen]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
        {/* Navbar Desktop & Mobile */}
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
            scrolled
                ? 'bg-white/90 backdrop-blur-xl shadow-sm py-4'
                : 'bg-transparent py-6'
        }`}>
            <div className="max-w-9xl mx-auto px-6 md:px-12 lg:px-16">
                <div className="flex items-center justify-between">

                    {/* Logo */}
                    <a
                    href="#home"
                    className={`text-2xl md:text-3xl tracking-[0.3em] font-light transition-all duration-700 ${
                    scrolled ? 'text-black' : 'text-white'
                }`}
                    >
                    KELLBOUTIQUE
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-12">
                    {menuItems.map((item, index) => (
                        <a
                        key={index}
                        href={item.href}
                        className={`text-xs tracking-widest uppercase font-light relative group transition-colors duration-300 ${
                        scrolled
                        ? 'text-gray-800 hover:text-black'
                        : 'text-white/90 hover:text-white'
                    }`}
                        >
                    {item.name}
                        <span className={`absolute -bottom-1 left-0 w-0 h-px transition-all duration-500 group-hover:w-full ${
                        scrolled ? 'bg-black' : 'bg-white'
                    }`} />
            </a>
            ))}
        </div>

        {/* Menu Button (Mobile) */}
        <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden relative z-[70] group"
            aria-label="Menu"
        >
            <div className="flex flex-col items-end gap-1.5 w-6">
                                <span className={`h-px transition-all duration-500 ${
                                    isMenuOpen
                                        ? 'w-6 rotate-45 translate-y-2 bg-white'
                                        : scrolled
                                            ? 'w-6 bg-black'
                                            : 'w-6 bg-white'
                                }`} />
                <span className={`h-px w-4 transition-all duration-500 ${
                    isMenuOpen
                        ? 'opacity-0 bg-white'
                        : scrolled
                            ? 'bg-black'
                            : 'bg-white'
                }`} />
                <span className={`h-px transition-all duration-500 ${
                    isMenuOpen
                        ? 'w-6 -rotate-45 -translate-y-2 bg-white'
                        : scrolled
                            ? 'w-6 bg-black'
                            : 'w-6 bg-white'
                }`} />
            </div>
        </button>
        </div>
</div>
</nav>

    {/* Mobile Menu Overlay */}
    <div
        className={`fixed inset-0 bg-black z-[60] transition-all duration-700 ${
            isMenuOpen
                ? 'opacity-100 visible'
                : 'opacity-0 invisible pointer-events-none'
        }`}
    >
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />

        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden opacity-30">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        </div>

        {/* Bouton de fermeture chic */}
        <button
            onClick={() => setIsMenuOpen(false)}
            className={`absolute top-8 right-6 md:right-12 z-[70] group transition-all duration-700 ${
                isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
            }`}
            style={{ transitionDelay: isMenuOpen ? '100ms' : '0ms' }}
            aria-label="Fermer le menu"
        >
            <div className="relative">
                {/* Cercle de fond au hover */}
                <div className="absolute inset-0 -m-3 rounded-full border border-white/20 scale-0 group-hover:scale-100 transition-transform duration-300" />

                {/* Icône X */}
                <X
                    size={28}
                    strokeWidth={1}
                    className="text-white/60 group-hover:text-white group-hover:rotate-90 transition-all duration-300"
                />
            </div>
        </button>

        {/* Menu Content */}
        <div className="relative h-full flex flex-col items-center justify-center px-8">

            {/* Navigation Links */}
            <nav className="flex flex-col items-center gap-8 mb-16">
                {menuItems.map((item, index) => (
                    <a
                    key={index}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-white text-3xl md:text-4xl font-light tracking-wider transition-all duration-700 hover:tracking-widest relative group ${
                    isMenuOpen
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0'
                }`}
                    style={{
                    transitionDelay: isMenuOpen ? `${index * 100 + 200}ms` : '0ms'
                }}
                    >
                {item.name}
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-px bg-white transition-all duration-500 group-hover:w-full" />
                    </a>
                    ))}
            </nav>

            {/* Divider */}
            <div className={`w-16 h-px bg-white/20 mb-12 transition-all duration-700 ${
                isMenuOpen ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
            }`} style={{ transitionDelay: isMenuOpen ? '600ms' : '0ms' }} />

            {/* Social Links */}
            <div className={`flex gap-8 mb-12 transition-all duration-700 ${
                isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`} style={{ transitionDelay: isMenuOpen ? '700ms' : '0ms' }}>
                {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                    <a
                        key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/60 hover:text-white transition-all duration-300 hover:scale-110"
                    aria-label={social.name}
                        >
                        <Icon size={22} strokeWidth={1.5} />
                </a>
                );
                })}
            </div>

            {/* Contact */}
            <div className={`text-center transition-all duration-700 ${
                isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`} style={{ transitionDelay: isMenuOpen ? '800ms' : '0ms' }}>
                <p className="text-white/40 text-xs tracking-widest uppercase mb-2">Contact</p>
                <a
                href="mailto:contact@kellboutique.com"
                className="text-white/60 hover:text-white text-sm transition-colors duration-300"
                >
                contact@kellboutique.com
            </a>
        </div>

        {/* Copyright */}
        <div className={`absolute bottom-8 left-0 right-0 text-center transition-all duration-700 ${
            isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`} style={{ transitionDelay: isMenuOpen ? '900ms' : '0ms' }}>
            <p className="text-white/30 text-xs tracking-wider">
                © 2024 KELLBOUTIQUE
            </p>
        </div>
    </div>
</div>
</>
);
};

export default Navbar;