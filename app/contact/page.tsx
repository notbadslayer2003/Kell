'use client';

import React, { useState, useEffect } from 'react';
import {Mail, Phone, MapPin, Send, Instagram, Facebook, Twitter, ArrowLeft} from 'lucide-react';

const ContactPage = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Logique de soumission du formulaire
        console.log(formData);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const contactInfo = [
        {
            icon: Mail,
            title: 'Email',
            detail: 'contact@kellboutique.com',
            href: 'mailto:contact@kellboutique.com'
        },
        {
            icon: Phone,
            title: 'Téléphone',
            detail: '+32 123 456 789',
            href: 'tel:+32123456789'
        },
        {
            icon: MapPin,
            title: 'Adresse',
            detail: 'Rue de la Mode 42, 1000 Bruxelles',
            href: 'https://maps.google.com'
        }
    ];

    const socialLinks = [
        { name: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
        { name: 'Facebook', icon: Facebook, href: 'https://facebook.com' },
        { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative h-[40vh] bg-black text-white flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />

                <div className="absolute inset-0 overflow-hidden opacity-20">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
                </div>

                <a
                  href="/"
                  className={`absolute top-8 left-6 md:left-12 z-20 group flex items-center gap-3 text-white/70 hover:text-white transition-all duration-500 ${
                      isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
                  }`}
                >
                    <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center group-hover:border-white group-hover:scale-110 transition-all duration-300">
                        <ArrowLeft size={18} strokeWidth={1.5} />
                    </div>
                    <span className="text-xs tracking-widest uppercase font-light hidden md:block">
                        Retour à l'Accueil
                    </span>
                </a>

                <div className={`relative z-10 text-center px-6 transition-all duration-1000 ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}>
                    <p className="text-white/60 text-xs tracking-widest uppercase mb-4">Contact</p>
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-wide mb-6">
                        Restons en Contact
                    </h1>
                    <p className="text-white/70 text-sm md:text-base font-light max-w-2xl mx-auto">
                        Notre équipe est à votre écoute pour répondre à toutes vos questions
                    </p>
                </div>
            </section>

            {/* Contact Form Section */}
            <section className="py-20 md:py-32 px-6 md:px-12 lg:px-16">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">

                        {/* Left Column - Contact Info */}
                        <div className="space-y-12">

                            {/* Intro Text */}
                            <div className={`transition-all duration-1000 delay-200 ${
                                isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
                            }`}>
                                <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
                                    Une Question ?
                                </h2>
                                <p className="text-gray-600 leading-relaxed font-light">
                                    Que ce soit pour une information sur nos produits, un conseil personnalisé ou simplement pour échanger,
                                    n'hésitez pas à nous contacter. Nous vous répondrons dans les plus brefs délais.
                                </p>
                            </div>

                            {/* Contact Cards */}
                            <div className="space-y-6">
                                {contactInfo.map((item, index) => {
                                    const Icon = item.icon;
                                    return (
                                        <div
                                            key={index}
                                            className={`group transition-all duration-1000 ${
                                                isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
                                            }`}
                                            style={{ transitionDelay: `${index * 100 + 400}ms` }}
                                        >
                                            <a
                                            href={item.href}
                                            target={item.icon === MapPin ? '_blank' : undefined}
                                            rel={item.icon === MapPin ? 'noopener noreferrer' : undefined}
                                            className="flex items-start gap-6 p-6 rounded-lg border border-gray-100 hover:border-gray-900 hover:shadow-md transition-all duration-300"
                                            >
                                            <div className="flex-shrink-0 w-12 h-12 bg-black rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                                <Icon size={20} className="text-white" strokeWidth={1.5} />
                                            </div>
                                            <div>
                                                <p className="text-gray-400 text-xs tracking-widest uppercase mb-2">
                                                    {item.title}
                                                </p>
                                                <p className="text-gray-900 font-light">
                                                    {item.detail}
                                                </p>
                                            </div>
                                        </a>
                                </div>
                                );
                                })}
                            </div>

                            {/* Horaires */}
                            <div className={`p-8 bg-gray-50 rounded-lg transition-all duration-1000 delay-700 ${
                                isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
                            }`}>
                                <h3 className="text-gray-900 font-medium mb-4 tracking-wide">
                                    Horaires d'Ouverture
                                </h3>
                                <div className="space-y-2 text-sm font-light text-gray-600">
                                    <div className="flex justify-between">
                                        <span>Lundi - Vendredi</span>
                                        <span>9h00 - 18h00</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Samedi</span>
                                        <span>10h00 - 17h00</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Dimanche</span>
                                        <span>Fermé</span>
                                    </div>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className={`transition-all duration-1000 delay-800 ${
                                isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
                            }`}>
                                <p className="text-gray-400 text-xs tracking-widest uppercase mb-4">
                                    Suivez-nous
                                </p>
                                <div className="flex gap-4">
                                    {socialLinks.map((social, index) => {
                                        const Icon = social.icon;
                                        return (
                                    <a
                                            key={index}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-12 h-12 border border-gray-200 rounded-full flex items-center justify-center hover:bg-black hover:border-black hover:text-white transition-all duration-300 group"
                                        aria-label={social.name}
                                            >
                                            <Icon size={18} strokeWidth={1.5} />
                                    </a>
                                    );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Contact Form */}
                        <div className={`transition-all duration-1000 delay-300 ${
                            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                        }`}>
                            <form onSubmit={handleSubmit} className="space-y-8">

                                {/* Name & Email Row */}
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-400 text-xs tracking-widest uppercase mb-3">
                                            Nom Complet *
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900 transition-colors duration-300 font-light"
                                            placeholder="Jean Dupont"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-400 text-xs tracking-widest uppercase mb-3">
                                            Email *
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900 transition-colors duration-300 font-light"
                                            placeholder="jean@example.com"
                                        />
                                    </div>
                                </div>

                                {/* Phone & Subject Row */}
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-400 text-xs tracking-widest uppercase mb-3">
                                            Téléphone
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900 transition-colors duration-300 font-light"
                                            placeholder="+32 123 456 789"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-400 text-xs tracking-widest uppercase mb-3">
                                            Sujet *
                                        </label>
                                        <input
                                            type="text"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900 transition-colors duration-300 font-light"
                                            placeholder="Demande d'information"
                                        />
                                    </div>
                                </div>

                                {/* Message */}
                                <div>
                                    <label className="block text-gray-400 text-xs tracking-widest uppercase mb-3">
                                        Message *
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="6"
                                        className="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900 transition-colors duration-300 resize-none font-light"
                                        placeholder="Écrivez votre message ici..."
                                    />
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="group w-full md:w-auto relative px-12 py-4 bg-black text-white rounded-full hover:bg-gray-900 transition-all duration-300 overflow-hidden flex items-center justify-center gap-3"
                                >
                                    <span className="text-sm tracking-widest uppercase font-medium">
                                        Envoyer le Message
                                    </span>
                                    <Send
                                        size={18}
                                        className="group-hover:translate-x-1 transition-transform duration-300"
                                    />
                                </button>

                                {/* Privacy Notice */}
                                <p className="text-gray-400 text-xs font-light leading-relaxed">
                                    En soumettant ce formulaire, vous acceptez que vos données soient utilisées pour vous recontacter
                                    dans le cadre de votre demande. Consultez notre politique de confidentialité pour plus d'informations.
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section (Optional) */}
            <section className="relative h-[400px] bg-gray-100">
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                        <MapPin size={48} className="text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-400 text-sm font-light">
                            Carte interactive à venir
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;