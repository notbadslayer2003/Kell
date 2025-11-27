'use client';

import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

const HappyReviews = () => {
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

        const element = document.getElementById('happy-reviews');
        if (element) observer.observe(element);

        return () => {
            if (element) observer.unobserve(element);
        };
    }, []);

    const reviews = [
        {
            name: "Sophie Martin",
            rating: 5,
            text: "Une qualité exceptionnelle et un service client irréprochable. Chaque pièce est unique et reflète un véritable savoir-faire.",
            date: "Il y a 2 jours"
        },
        {
            name: "Julie Dubois",
            rating: 5,
            text: "J'adore mes bijoux KELLBOUTIQUE ! L'élégance et la finesse des créations sont tout simplement sublimes.",
            date: "Il y a 1 semaine"
        },
        {
            name: "Marie Laurent",
            rating: 5,
            text: "Un rapport qualité-prix imbattable. Les matériaux sont nobles et la livraison a été très rapide.",
            date: "Il y a 2 semaines"
        }
    ];

    return (
        <section id="happy-reviews" className="py-20 md:py-32 px-6 md:px-12 lg:px-16 bg-gray-50">
            <div className="max-w-7xl mx-auto">

                {/* Header Section */}
                <div className="grid md:grid-cols-2 gap-12 md:gap-20 mb-16 md:mb-24 pb-12 md:pb-16 border-b border-gray-200">

                    {/* Titre */}
                    <div className={`transition-all duration-1000 ${
                        isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
                    }`}>
                        <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light text-gray-900 leading-tight">
                            Découvrez tous<br />nos avis
                        </h2>
                    </div>

                    {/* Description */}
                    <div className={`flex items-center transition-all duration-1000 delay-200 ${
                        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                    }`}>
                        <p className="text-sm md:text-base text-gray-600 leading-relaxed font-light">
                            Notre collection de bijoux allie un luxe intemporel à un style contemporain, idéale pour celles et ceux qui apprécient à la fois la tradition et la tendance.                        </p>
                    </div>
                </div>

                {/* Reviews Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <div
                            key={index}
                            className={`bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-500 ${
                                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                            }`}
                            style={{ transitionDelay: `${index * 150 + 400}ms` }}
                        >
                            {/* Stars */}
                            <div className="flex gap-1 mb-4">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={18}
                                        className="fill-gray-900 text-gray-900"
                                    />
                                ))}
                            </div>

                            {/* Review Text */}
                            <p className="text-gray-700 text-sm leading-relaxed mb-6 font-light">
                                "{review.text}"
                            </p>

                            {/* Author & Date */}
                            <div className="pt-4 border-t border-gray-100">
                                <p className="text-gray-900 font-medium text-sm mb-1">
                                    {review.name}
                                </p>
                                <p className="text-gray-400 text-xs">
                                    {review.date}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HappyReviews;