'use client';

import React, { useState, useEffect } from 'react';
import { Heart, Plus, ArrowRight } from 'lucide-react';
import Link from "next/link";

interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    originalPrice: number;
    image: string;
    liked: boolean;
}

const Product = () => {
    const [activeFilter, setActiveFilter] = useState('All');
    const [isVisible, setIsVisible] = useState(false);
    const [products, setProducts] = useState<Product[]>([
        {
            id: 1,
            name: 'Metal Ring',
            category: 'Ring',
            price: 168.000,
            originalPrice: 188.000,
            image: '/images/metal-ring.jpg',
            liked: false
        },
        {
            id: 2,
            name: 'Golding Ring',
            category: 'Ring',
            price: 174.000,
            originalPrice: 199.000,
            image: '/images/golding-ring.jpg',
            liked: false
        },
        {
            id: 3,
            name: 'Wedding Ring',
            category: 'Ring',
            price: 138.000,
            originalPrice: 168.000,
            image: '/images/wedding-ring.jpg',
            liked: false
        },
        {
            id: 4,
            name: 'Diamond Necklace',
            category: 'Neck piece',
            price: 245.000,
            originalPrice: 280.000,
            image: '/images/necklace.jpg',
            liked: false
        },
        {
            id: 5,
            name: 'Pearl Earring',
            category: 'Earring',
            price: 89.000,
            originalPrice: 110.000,
            image: '/images/earring.jpg',
            liked: false
        },
        {
            id: 6,
            name: 'Gold Bracelet',
            category: 'Bracelet',
            price: 156.000,
            originalPrice: 180.000,
            image: '/images/bracelet.jpg',
            liked: false
        }
    ]);

    const filters = ['All', 'Ring', 'Neck piece', 'Earring', 'Bracelet', 'Customized'];

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const toggleLike = (id: number) => {
        setProducts(products.map(product =>
            product.id === id ? { ...product, liked: !product.liked } : product
        ));
    };

    const filteredProducts = activeFilter === 'All'
        ? products
        : products.filter(product => product.category === activeFilter);

    return (
        <section id="collection" className="py-16 md:py-24 lg:py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
            {/* Éléments décoratifs subtils (rappel du Header) */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
                <div className="absolute top-40 right-20 w-96 h-96 bg-purple-100 rounded-full blur-3xl" />
                <div className="absolute bottom-40 left-20 w-96 h-96 bg-pink-100 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">

                {/* Titre avec animation d'entrée (style Header) */}
                <div className={`text-center mb-12 md:mb-16 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tight text-gray-900 mb-4">
                        Découvrez notre
                        <br />
                        <span className="italic">nouvelle collection</span>
                    </h2>
                </div>

                {/* Filtres (style épuré et moderne) */}
                <div className={`flex flex-wrap justify-center gap-4 md:gap-6 mb-12 md:mb-16 transform transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-6 py-2 text-sm md:text-base tracking-wider font-light transition-all duration-300 relative ${
                                activeFilter === filter
                                    ? 'text-black'
                                    : 'text-gray-400 hover:text-gray-600'
                            }`}
                        >
                            {filter}
                            {activeFilter === filter && (
                                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" />
                            )}
                        </button>
                    ))}
                </div>

                {/* Grille de produits */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {filteredProducts.map((product, index) => (
                        <div
                            key={product.id}
                            className={`group transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                            style={{ transitionDelay: `${400 + index * 100}ms` }}
                        >
                            {/* Carte produit */}
                            <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2">

                                {/* Image container */}
                                <div className="relative aspect-square bg-gray-100 overflow-hidden">
                                    {/* Placeholder pour l'image - remplacez avec vos vraies images */}
                                    <div
                                        className="w-full h-full bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                                        style={{
                                            backgroundImage: `url('${product.image}')`,
                                            backgroundColor: '#f3f4f6' // Fallback
                                        }}
                                    >
                                        {/* Overlay au hover */}
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />
                                    </div>

                                    {/* Bouton Like */}
                                    <button
                                        onClick={() => toggleLike(product.id)}
                                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all duration-300 shadow-sm hover:shadow-md"
                                    >
                                        <Heart
                                            size={20}
                                            className={`transition-all duration-300 ${
                                                product.liked
                                                    ? 'fill-red-500 text-red-500 scale-110'
                                                    : 'text-gray-600'
                                            }`}
                                        />
                                    </button>
                                </div>

                                {/* Info produit */}
                                <div className="p-6">
                                    <h3 className="text-xl md:text-2xl font-light text-gray-900 mb-3 tracking-wide">
                                        {product.name}
                                    </h3>

                                    <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl font-light text-gray-900">
                      ${product.price.toLocaleString()}
                    </span>
                                        <span className="text-sm text-gray-400 line-through">
                      ${product.originalPrice.toLocaleString()}
                    </span>
                                    </div>

                                    {/* Bouton Add to cart */}
                                    <button className="group/btn w-full flex items-center justify-between px-6 py-3 bg-black text-white hover:bg-gray-900 transition-all duration-300 overflow-hidden relative">
                    <span className="relative z-10 text-sm tracking-widest font-medium">
                      Ajouter au panier
                    </span>
                                        <Plus
                                            size={20}
                                            className="relative z-10 group-hover/btn:rotate-90 transition-transform duration-300"
                                        />
                                        {/* Effet de brillance au hover */}
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bouton View All Product (style Header) */}
                <div className={`text-center transform transition-all duration-1000 delay-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    <Link href="/products" className="group inline-flex items-center gap-3 px-8 py-4 border-2 border-black rounded-full hover:bg-black hover:text-white transition-all duration-300 overflow-hidden relative">
                        <span className="absolute inset-0 bg-black transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                        <span className="relative z-10 text-sm tracking-widest font-medium">
              Voir tous nos produits
            </span>
                        <ArrowRight
                            size={20}
                            className="relative z-10 group-hover:translate-x-1 transition-transform duration-300"
                        />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Product;