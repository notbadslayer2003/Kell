'use client';

import React, { useState, useEffect } from 'react';
import { Instagram, Facebook, Twitter, Mail, ArrowRight } from 'lucide-react';

const Footer = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        const element = document.getElementById('footer');
        if (element) observer.observe(element);

        return () => {
            if (element) observer.unobserve(element);
        };
    }, []);

    const menuItems = [
        { name: 'Accueil', href: '#home' },
        { name: 'Collections', href: '#collection' },
        { name: 'Notre Histoire', href: '#about' },
        { name: 'Contact', href: '#contact' }
    ];

    const socialLinks = [
        { name: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
        { name: 'Facebook', icon: Facebook, href: 'https://facebook.com' },
        { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' }
    ];

    const legalLinks = [
        { name: 'Mentions Légales', href: '#legal' },
        { name: 'Politique de Confidentialité', href: '#privacy' },
        { name: 'CGV', href: '#cgv' }
    ];

    return (
        <footer id="footer" className="relative bg-black text-white overflow-hidden">
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />

            {/* Decorative elements */}
            <div className="absolute inset-0 overflow-hidden opacity-20">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-16 md:py-20">

                {/* Top Section - Logo & Newsletter */}
                <div className="grid md:grid-cols-2 gap-12 mb-16 pb-16 border-b border-white/10">

                    {/* Logo & Description */}
                    <div className={`space-y-6 transition-all duration-1000 ${
                        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                    }`}>
                        <h3 className="text-3xl md:text-4xl tracking-[0.3em] font-light">
                            KELLBOUTIQUE
                        </h3>
                        <p className="text-white/60 text-sm leading-relaxed font-light max-w-md">
                            L'élégance intemporelle au service de votre style. Découvrez notre collection exclusive de pièces raffinées et authentiques.
                        </p>
                    </div>

                    {/* Newsletter */}
                    <div className={`flex flex-col justify-center transition-all duration-1000 delay-200 ${
                        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                    }`}>
                        <p className="text-white/40 text-xs tracking-widest uppercase mb-4">
                            Newsletter
                        </p>
                        <p className="text-white/70 text-sm mb-4 font-light">
                            Inscrivez-vous pour recevoir nos dernières nouveautés
                        </p>
                        <div className="flex gap-3">
                            <input
                                type="email"
                                placeholder="Votre email"
                                className="flex-1 bg-white/5 border border-white/20 rounded-full px-6 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/40 transition-colors duration-300"
                            />
                            <button className="group bg-white text-black rounded-full px-6 py-3 hover:bg-white/90 transition-all duration-300 flex items-center gap-2">
                                <span className="text-sm font-medium">OK</span>
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Middle Section - Navigation & Links */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-16">

                    {/* Navigation */}
                    <div className={`transition-all duration-1000 delay-300 ${
                        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                    }`}>
                        <h4 className="text-white/40 text-xs tracking-widest uppercase mb-6">
                            Navigation
                        </h4>
                        <nav className="flex flex-col gap-3">
                            {menuItems.map((item, index) => (
                                <a
                                key={index}
                                href={item.href}
                                className="text-white/70 hover:text-white text-sm transition-colors duration-300 font-light"
                                >
                            {item.name}
                                </a>
                                ))}
                        </nav>
                    </div>

                    {/* Informations */}
                    <div className={`transition-all duration-1000 delay-400 ${
                        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                    }`}>
                        <h4 className="text-white/40 text-xs tracking-widest uppercase mb-6">
                            Informations
                        </h4>
                        <nav className="flex flex-col gap-3">
                            {legalLinks.map((link, index) => (
                                <a
                                key={index}
                                href={link.href}
                                className="text-white/70 hover:text-white text-sm transition-colors duration-300 font-light"
                                >
                            {link.name}
                                </a>
                                ))}
                        </nav>
                    </div>

                    {/* Contact */}
                    <div className={`transition-all duration-1000 delay-500 ${
                        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                    }`}>
                        <h4 className="text-white/40 text-xs tracking-widest uppercase mb-6">
                            Contact
                        </h4>
                        <div className="flex flex-col gap-3">
                        <a
                            href="mailto:contact@kellboutique.com"
                            className="text-white/70 hover:text-white text-sm transition-colors duration-300 flex items-center gap-2 font-light"
                            >
                            <Mail size={16} />
                            contact@kellboutique.com
                        </a>
                        <p className="text-white/70 text-sm font-light">
                            +32 123 456 789
                        </p>
                    </div>
                </div>

                {/* Horaires */}
                <div className={`transition-all duration-1000 delay-600 ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}>
                    <h4 className="text-white/40 text-xs tracking-widest uppercase mb-6">
                        Horaires
                    </h4>
                    <div className="text-white/70 text-sm space-y-2 font-light">
                        <p>Lun - Ven: 9h - 18h</p>
                        <p>Sam: 10h - 17h</p>
                        <p>Dim: Fermé</p>
                    </div>
                </div>
            </div>

            {/* Bottom Section - Social & Copyright */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-white/10">

                {/* Social Links */}
                <div className={`flex gap-6 transition-all duration-1000 delay-700 ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}>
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
                            <Icon size={20} strokeWidth={1.5} />
                    </a>
                    );
                    })}
                </div>

                {/* Copyright */}
                <div className={`text-white/30 text-xs tracking-wider transition-all duration-1000 delay-800 ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}>
                    <p>© 2024 KELLBOUTIQUE. Tous droits réservés.</p>
                </div>
            </div>
        </div>
</footer>
);
};

export default Footer;