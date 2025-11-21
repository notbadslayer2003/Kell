'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, ShoppingBag, Heart, Eye, Filter, Search, ChevronDown, ChevronLeft, ChevronRight, X, Plus, Minus, Trash2, Check } from 'lucide-react';

const ProductsPage = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('Tous');
    const [sortBy, setSortBy] = useState('Nouveautés');
    const [hoveredProduct, setHoveredProduct] = useState(null);
    const [favorites, setFavorites] = useState([]);
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [showFilters, setShowFilters] = useState(false);
    const [notification, setNotification] = useState(null);

    // Filtres avancés
    const [priceRange, setPriceRange] = useState([0, 1000]);
    const [minRating, setMinRating] = useState(0);
    const [inStock, setInStock] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    // Afficher notification
    const showNotification = (message) => {
        setNotification(message);
        setTimeout(() => setNotification(null), 3000);
    };

    const categories = [
        'Tous',
        'Colliers',
        'Bracelets',
        'Boucles d\'oreilles',
        'Bagues',
        'Montres'
    ];

    const sortOptions = [
        'Nouveautés',
        'Prix croissant',
        'Prix décroissant',
        'Populaires',
        'Meilleures notes'
    ];

    const products = [
        {
            id: 1,
            name: 'Collier Éternité',
            category: 'Colliers',
            price: 299,
            originalPrice: 399,
            images: ['/images/product1.jpg', '/images/product1-2.jpg', '/images/product1-3.jpg'],
            badge: 'Nouveau',
            rating: 4.8,
            reviews: 124,
            inStock: true,
            description: 'Un collier raffiné en or blanc 18 carats orné de diamants sertis, incarnant l\'élégance intemporelle.',
            details: 'Matériau : Or blanc 18K, Pierres : Diamants 0.5ct, Longueur : 45cm ajustable'
        },
        {
            id: 2,
            name: 'Bracelet Lumière',
            category: 'Bracelets',
            price: 159,
            images: ['/images/product2.jpg', '/images/product2-2.jpg'],
            badge: 'Best Seller',
            rating: 4.9,
            reviews: 89,
            inStock: true,
            description: 'Bracelet délicat en argent sterling avec des cristaux scintillants qui capturent la lumière.',
            details: 'Matériau : Argent 925, Pierres : Cristaux Swarovski, Taille : Ajustable'
        },
        {
            id: 3,
            name: 'Boucles Céleste',
            category: 'Boucles d\'oreilles',
            price: 189,
            images: ['/images/product3.jpg', '/images/product3-2.jpg', '/images/product3-3.jpg'],
            rating: 4.7,
            reviews: 56,
            inStock: false,
            description: 'Boucles d\'oreilles pendantes avec des perles d\'eau douce et touches d\'or rose.',
            details: 'Matériau : Or rose 14K, Perles : Eau douce 8mm, Longueur : 3.5cm'
        },
        {
            id: 4,
            name: 'Bague Élégance',
            category: 'Bagues',
            price: 249,
            originalPrice: 299,
            images: ['/images/product4.jpg', '/images/product4-2.jpg'],
            badge: '-17%',
            rating: 5.0,
            reviews: 203,
            inStock: true,
            description: 'Bague solitaire classique avec un diamant taille brillant monté sur or jaune.',
            details: 'Matériau : Or jaune 18K, Pierre : Diamant 0.75ct, Tailles : 50-60'
        },
        {
            id: 5,
            name: 'Montre Prestige',
            category: 'Montres',
            price: 599,
            images: ['/images/product5.jpg', '/images/product5-2.jpg', '/images/product5-3.jpg'],
            badge: 'Nouveau',
            rating: 4.9,
            reviews: 78,
            inStock: true,
            description: 'Montre automatique suisse avec boîtier en acier inoxydable et bracelet en cuir véritable.',
            details: 'Mouvement : Automatique suisse, Boîtier : Acier 40mm, Étanchéité : 50m'
        },
        {
            id: 6,
            name: 'Collier Diamant',
            category: 'Colliers',
            price: 449,
            images: ['/images/product6.jpg', '/images/product6-2.jpg'],
            rating: 4.8,
            reviews: 145,
            inStock: true,
            description: 'Pendentif en forme de cœur serti de diamants sur chaîne en or blanc.',
            details: 'Matériau : Or blanc 18K, Diamants : 1.2ct total, Longueur : 42cm'
        },
        {
            id: 7,
            name: 'Bracelet Or Rose',
            category: 'Bracelets',
            price: 199,
            images: ['/images/product7.jpg', '/images/product7-2.jpg', '/images/product7-3.jpg'],
            badge: 'Best Seller',
            rating: 4.9,
            reviews: 167,
            inStock: true,
            description: 'Bracelet chaîne fine en or rose avec charms délicats et fermoir sécurisé.',
            details: 'Matériau : Or rose 14K, Longueur : 18cm ajustable, Poids : 3.2g'
        },
        {
            id: 8,
            name: 'Boucles Perles',
            category: 'Boucles d\'oreilles',
            price: 129,
            images: ['/images/product8.jpg', '/images/product8-2.jpg'],
            rating: 4.6,
            reviews: 92,
            inStock: true,
            description: 'Puces d\'oreilles classiques avec perles de culture et monture en argent.',
            details: 'Matériau : Argent 925, Perles : Culture 7mm, Fermoir : Poussette'
        }
    ];

    // Ajouter au panier
    const addToCart = (product, quantity = 1) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [...prev, { ...product, quantity }];
        });
        showNotification(`${product.name} ajouté au panier !`);
    };

    // Mettre à jour quantité
    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity === 0) {
            removeFromCart(productId);
            return;
        }
        setCart(prev =>
            prev.map(item =>
                item.id === productId ? { ...item, quantity: newQuantity } : item
            )
        );
    };

    // Supprimer du panier
    const removeFromCart = (productId) => {
        setCart(prev => prev.filter(item => item.id !== productId));
        showNotification('Produit retiré du panier');
    };

    // Toggle favoris
    const toggleFavorite = (productId) => {
        setFavorites(prev =>
            prev.includes(productId)
                ? prev.filter(id => id !== productId)
                : [...prev, productId]
        );
    };

    // Ouvrir modal produit
    const openProductModal = (product) => {
        setSelectedProduct(product);
        setCurrentImageIndex(0);
    };

    // Navigation carousel
    const nextImage = () => {
        if (selectedProduct) {
            setCurrentImageIndex(prev =>
                prev === selectedProduct.images.length - 1 ? 0 : prev + 1
            );
        }
    };

    const prevImage = () => {
        if (selectedProduct) {
            setCurrentImageIndex(prev =>
                prev === 0 ? selectedProduct.images.length - 1 : prev - 1
            );
        }
    };

    // Filtrer et trier produits
    const getFilteredAndSortedProducts = () => {
        let filtered = products;

        // Filtre catégorie
        if (selectedCategory !== 'Tous') {
            filtered = filtered.filter(p => p.category === selectedCategory);
        }

        // Filtre prix
        filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

        // Filtre rating
        filtered = filtered.filter(p => p.rating >= minRating);

        // Filtre stock
        if (inStock) {
            filtered = filtered.filter(p => p.inStock);
        }

        // Tri
        switch (sortBy) {
            case 'Prix croissant':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'Prix décroissant':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'Populaires':
                filtered.sort((a, b) => b.reviews - a.reviews);
                break;
            case 'Meilleures notes':
                filtered.sort((a, b) => b.rating - a.rating);
                break;
            default:
                break;
        }

        return filtered;
    };

    const filteredProducts = getFilteredAndSortedProducts();

    // Calcul total panier
    const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div className="min-h-screen bg-white">

            {/* Notification Toast */}
            {notification && (
                <div className="fixed top-24 right-6 z-[100] bg-black text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 animate-slide-in">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <Check size={16} />
                    </div>
                    <span className="text-sm font-light">{notification}</span>
                </div>
            )}

            {/* Hero Section */}
            <section className="relative h-[50vh] bg-black text-white flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />

                <div className="absolute inset-0 overflow-hidden opacity-20">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
                </div>

                {/* Bouton Retour */}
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

            {/* Panier Icon */}
            <button
                onClick={() => setIsCartOpen(true)}
                className={`absolute top-8 right-6 md:right-12 z-20 group transition-all duration-500 ${
                    isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                }`}
            >
                <div className="relative">
                    <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center group-hover:border-white group-hover:scale-110 transition-all duration-300">
                        <ShoppingBag size={18} strokeWidth={1.5} />
                    </div>
                    {cartItemsCount > 0 && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-white text-black rounded-full flex items-center justify-center text-xs font-medium">
                            {cartItemsCount}
                        </div>
                    )}
                </div>
            </button>

            <div className={`relative z-10 text-center px-6 transition-all duration-1000 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}>
                <p className="text-white/60 text-xs tracking-widest uppercase mb-4">Notre Collection</p>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-wide mb-6">
                    Découvrez l'Excellence
                </h1>
                <p className="text-white/70 text-sm md:text-base font-light max-w-2xl mx-auto mb-8">
                    Une sélection raffinée de pièces uniques conçues pour sublimer chaque instant
                </p>

                {/* Search Bar */}
                <div className="max-w-xl mx-auto relative">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                    <input
                        type="text"
                        placeholder="Rechercher un produit..."
                        className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-14 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-white/40 transition-colors duration-300"
                    />
                </div>
            </div>
        </section>

    {/* Filters & Sort Section */}
    <section className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">

                {/* Categories */}
                <div className={`flex flex-wrap justify-center gap-3 transition-all duration-1000 delay-200 ${
                    isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
                }`}>
                    {categories.map((category, index) => (
                        <button
                            key={index}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-6 py-2 rounded-full text-xs tracking-widest uppercase font-light transition-all duration-300 ${
                                selectedCategory === category
                                    ? 'bg-black text-white'
                                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Sort & Filter */}
                <div className={`flex items-center gap-4 transition-all duration-1000 delay-300 ${
                    isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
                }`}>
                    {/* Sort Dropdown */}
                    <div className="relative">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="appearance-none bg-white border border-gray-200 rounded-full pl-6 pr-12 py-2 text-xs tracking-wide text-gray-700 focus:outline-none focus:border-gray-900 cursor-pointer"
                        >
                            {sortOptions.map((option, index) => (
                                <option key={index} value={option}>{option}</option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                    </div>

                    {/* Filter Button */}
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="flex items-center gap-2 border border-gray-200 rounded-full px-6 py-2 hover:border-gray-900 transition-colors duration-300"
                    >
                        <Filter size={16} />
                        <span className="text-xs tracking-wide">Filtres</span>
                    </button>
                </div>
            </div>

            {/* Advanced Filters Panel */}
            {showFilters && (
                <div className="mt-6 pt-6 border-t border-gray-100 grid md:grid-cols-3 gap-6">
                    {/* Prix */}
                    <div>
                        <label className="block text-gray-700 text-xs tracking-widest uppercase mb-3">
                            Prix: {priceRange[0]}€ - {priceRange[1]}€
                        </label>
                        <input
                            type="range"
                            min="0"
                            max="1000"
                            value={priceRange[1]}
                            onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                            className="w-full"
                        />
                    </div>

                    {/* Rating */}
                    <div>
                        <label className="block text-gray-700 text-xs tracking-widest uppercase mb-3">
                            Note minimum
                        </label>
                        <div className="flex gap-2">
                            {[0, 3, 4, 4.5].map((rating) => (
                                <button
                                    key={rating}
                                    onClick={() => setMinRating(rating)}
                                    className={`px-4 py-2 rounded-full text-xs transition-all duration-300 ${
                                        minRating === rating
                                            ? 'bg-black text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                                >
                                    {rating === 0 ? 'Tous' : `${rating}+`}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Stock */}
                    <div>
                        <label className="block text-gray-700 text-xs tracking-widest uppercase mb-3">
                            Disponibilité
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={inStock}
                                onChange={(e) => setInStock(e.target.checked)}
                                className="w-5 h-5 rounded border-gray-300"
                            />
                            <span className="text-sm text-gray-700">En stock uniquement</span>
                        </label>
                    </div>
                </div>
            )}
        </div>
    </section>

    {/* Products Grid */}
    <section className="py-16 md:py-24 px-6 md:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto">

            {/* Results Count */}
            <div className={`mb-12 transition-all duration-1000 delay-400 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}>
                <p className="text-gray-500 text-sm font-light">
                    <span className="text-gray-900 font-medium">{filteredProducts.length}</span> produits disponibles
                </p>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredProducts.map((product, index) => (
                    <div
                        key={product.id}
                        onMouseEnter={() => setHoveredProduct(product.id)}
                        onMouseLeave={() => setHoveredProduct(null)}
                        className={`group cursor-pointer transition-all duration-1000 ${
                            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                        }`}
                        style={{ transitionDelay: `${index * 100 + 500}ms` }}
                    >
                        {/* Product Image */}
                        <div className="relative aspect-square mb-4 overflow-hidden rounded-lg bg-gray-100">

                            {/* Image Placeholder */}
                            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                                <ShoppingBag size={48} className="text-gray-300" />
                            </div>

                            {/* Stock Badge */}
                            {!product.inStock && (
                                <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-medium bg-gray-500 text-white">
                                    Rupture
                                </div>
                            )}

                            {/* Badge */}
                            {product.badge && product.inStock && (
                                <div className={`absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-medium ${
                                    product.badge === 'Nouveau'
                                        ? 'bg-black text-white'
                                        : product.badge === 'Best Seller'
                                            ? 'bg-yellow-400 text-black'
                                            : 'bg-red-500 text-white'
                                }`}>
                                    {product.badge}
                                </div>
                            )}

                            {/* Quick Actions */}
                            <div className={`absolute top-4 right-4 z-10 flex flex-col gap-2 transition-all duration-300 ${
                                hoveredProduct === product.id ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                            }`}>
                                <button
                                    onClick={() => toggleFavorite(product.id)}
                                    className={`w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center transition-all duration-300 ${
                                        favorites.includes(product.id)
                                            ? 'bg-red-500 text-white'
                                            : 'bg-white/90 text-gray-700 hover:bg-white'
                                    }`}
                                >
                                    <Heart
                                        size={18}
                                        className={favorites.includes(product.id) ? 'fill-current' : ''}
                                    />
                                </button>
                                <button
                                    onClick={() => openProductModal(product)}
                                    className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors duration-300"
                                >
                                    <Eye size={18} className="text-gray-700" />
                                </button>
                            </div>

                            {/* Add to Cart Overlay */}
                            {product.inStock && (
                                <div className={`absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent transition-all duration-300 ${
                                    hoveredProduct === product.id ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                                }`}>
                                    <button
                                        onClick={() => addToCart(product)}
                                        className="w-full bg-white text-black py-3 rounded-full text-xs tracking-widest uppercase font-medium hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center gap-2"
                                    >
                                        <ShoppingBag size={16} />
                                        Ajouter au Panier
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Product Info */}
                        <div className="space-y-2">
                            <p className="text-gray-400 text-xs tracking-widest uppercase">
                                {product.category}
                            </p>
                            <h3 className="text-gray-900 font-light group-hover:text-gray-600 transition-colors duration-300">
                                {product.name}
                            </h3>

                            {/* Rating */}
                            <div className="flex items-center gap-2">
                                <div className="flex gap-0.5">
                                    {[...Array(5)].map((_, i) => (
                                        <div
                                            key={i}
                                            className={`w-3 h-3 rounded-full ${
                                                i < Math.floor(product.rating)
                                                    ? 'bg-yellow-400'
                                                    : 'bg-gray-200'
                                            }`}
                                        />
                                    ))}
                                </div>
                                <span className="text-xs text-gray-500">
                                            {product.rating} ({product.reviews})
                                        </span>
                            </div>

                            {/* Price */}
                            <div className="flex items-center gap-3">
                                        <span className="text-gray-900 font-medium text-lg">
                                            {product.price}€
                                        </span>
                                {product.originalPrice && (
                                    <span className="text-gray-400 text-sm line-through">
                                                {product.originalPrice}€
                                            </span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* No Results */}
            {filteredProducts.length === 0 && (
                <div className="text-center py-20">
                    <ShoppingBag size={64} className="text-gray-300 mx-auto mb-4" />
                    <h3 className="text-2xl font-light text-gray-900 mb-2">
                        Aucun produit trouvé
                    </h3>
                    <p className="text-gray-500 mb-6">
                        Essayez de modifier vos filtres
                    </p>
                    <button
                        onClick={() => {
                            setSelectedCategory('Tous');
                            setPriceRange([0, 1000]);
                            setMinRating(0);
                            setInStock(false);
                        }}
                        className="px-8 py-3 bg-black text-white rounded-full text-sm tracking-widest uppercase hover:bg-gray-900 transition-colors duration-300"
                    >
                        Réinitialiser les filtres
                    </button>
                </div>
            )}

            {/* Load More Button */}
            {filteredProducts.length > 0 && (
                <div className={`mt-16 text-center transition-all duration-1000 delay-1000 ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}>
                    <button className="group px-12 py-4 border-2 border-black rounded-full hover:bg-black hover:text-white transition-all duration-300 inline-flex items-center gap-3">
                                <span className="text-sm tracking-widest uppercase font-medium">
                                    Charger Plus
                                </span>
                        <ChevronDown size={18} className="group-hover:translate-y-1 transition-transform duration-300" />
                    </button>
                </div>
            )}
        </div>
    </section>

    {/* Product Modal */}
    {selectedProduct && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-fade-in">
            <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto relative">
                {/* Close Button */}
                <button
                    onClick={() => setSelectedProduct(null)}
                    className="absolute top-6 right-6 z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors duration-300 shadow-lg"
                >
                    <X size={20} />
                </button>

                <div className="grid md:grid-cols-2 gap-8 p-8">
                    {/* Image Carousel */}
                    <div className="space-y-4">
                        {/* Main Image */}
                        <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                                <ShoppingBag size={64} className="text-gray-300" />
                            </div>

                            {/* Navigation Arrows */}
                            {selectedProduct.images.length > 1 && (
                                <>
                                    <button
                                        onClick={prevImage}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors duration-300"
                                    >
                                        <ChevronLeft size={20} />
                                    </button>
                                    <button
                                        onClick={nextImage}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors duration-300"
                                    >
                                        <ChevronRight size={20} />
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Thumbnails */}
                        <div className="flex gap-2">
                            {selectedProduct.images.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentImageIndex(index)}
                                    className={`flex-1 aspect-square bg-gray-100 rounded-lg transition-all duration-300 ${
                                        currentImageIndex === index
                                            ? 'ring-2 ring-black'
                                            : 'opacity-60 hover:opacity-100'
                                    }`}
                                >
                                    <div className="w-full h-full flex items-center justify-center">
                                        <ShoppingBag size={24} className="text-gray-300" />
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Details */}
                    <div className="space-y-6">
                        {/* Category & Stock */}
                        <div className="flex items-center justify-between">
                            <p className="text-gray-400 text-xs tracking-widest uppercase">
                                {selectedProduct.category}
                            </p>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                selectedProduct.inStock
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-red-100 text-red-700'
                            }`}>
                                        {selectedProduct.inStock ? 'En Stock' : 'Rupture'}
                                    </span>
                        </div>

                        {/* Name */}
                        <h2 className="text-4xl font-light text-gray-900">
                            {selectedProduct.name}
                        </h2>

                        {/* Rating */}
                        <div className="flex items-center gap-3">
                            <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <div
                                        key={i}
                                        className={`w-4 h-4 rounded-full ${
                                            i < Math.floor(selectedProduct.rating)
                                                ? 'bg-yellow-400'
                                                : 'bg-gray-200'
                                        }`}
                                    />
                                ))}
                            </div>
                            <span className="text-sm text-gray-600">
                                        {selectedProduct.rating} ({selectedProduct.reviews} avis)
                                    </span>
                        </div>

                        {/* Price */}
                        <div className="flex items-center gap-4">
                                    <span className="text-4xl font-light text-gray-900">
                                        {selectedProduct.price}€
                                    </span>
                            {selectedProduct.originalPrice && (
                                <span className="text-xl text-gray-400 line-through">
                                            {selectedProduct.originalPrice}€
                                        </span>
                            )}
                        </div>

                        {/* Description */}
                        <div className="border-t border-b border-gray-100 py-6">
                            <p className="text-gray-600 leading-relaxed font-light">
                                {selectedProduct.description}
                            </p>
                        </div>

                        {/* Details */}
                        <div>
                            <h3 className="text-sm tracking-widest uppercase text-gray-900 mb-3">
                                Détails du Produit
                            </h3>
                            <p className="text-sm text-gray-600 leading-relaxed font-light">
                                {selectedProduct.details}
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4">
                            <button
                                onClick={() => {
                                    addToCart(selectedProduct);
                                    setSelectedProduct(null);
                                }}
                                disabled={!selectedProduct.inStock}
                                className="flex-1 bg-black text-white py-4 rounded-full text-sm tracking-widest uppercase font-medium hover:bg-gray-900 transition-colors duration-300 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                <ShoppingBag size={18} />
                                {selectedProduct.inStock ? 'Ajouter au Panier' : 'Indisponible'}
                            </button>
                            <button
                                onClick={() => toggleFavorite(selectedProduct.id)}
                                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ${
                                    favorites.includes(selectedProduct.id)
                                        ? 'bg-red-500 text-white'
                                        : 'border-2 border-gray-200 text-gray-700 hover:border-gray-900'
                                }`}
                            >
                                <Heart
                                    size={20}
                                    className={favorites.includes(selectedProduct.id) ? 'fill-current' : ''}
                                />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )}

    {/* Cart Sidebar */}
    <div className={`fixed inset-y-0 right-0 w-full md:w-[480px] bg-white shadow-2xl z-50 transform transition-transform duration-500 ${
        isCartOpen ? 'translate-x-0' : 'translate-x-full'
    }`}>
        <div className="h-full flex flex-col">
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-light text-gray-900">Panier</h2>
                    <p className="text-sm text-gray-500 mt-1">
                        {cartItemsCount} {cartItemsCount > 1 ? 'articles' : 'article'}
                    </p>
                </div>
                <button
                    onClick={() => setIsCartOpen(false)}
                    className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:border-gray-900 transition-colors duration-300"
                >
                    <X size={20} />
                </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                    <div className="text-center py-20">
                        <ShoppingBag size={64} className="text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 font-light">Votre panier est vide</p>
                    </div>
                ) : (
                    cart.map((item) => (
                        <div key={item.id} className="flex gap-4 group">
                            {/* Image */}
                            <div className="w-24 h-24 bg-gray-100 rounded-lg flex-shrink-0 flex items-center justify-center">
                                <ShoppingBag size={32} className="text-gray-300" />
                            </div>

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                                <h3 className="text-gray-900 font-light mb-1 truncate">
                                    {item.name}
                                </h3>
                                <p className="text-gray-400 text-xs tracking-widest uppercase mb-2">
                                    {item.category}
                                </p>
                                <p className="text-gray-900 font-medium">
                                    {item.price}€
                                </p>

                                {/* Quantity Controls */}
                                <div className="flex items-center gap-3 mt-3">
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        className="w-8 h-8 border border-gray-200 rounded-full flex items-center justify-center hover:border-gray-900 transition-colors duration-300"
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <span className="text-sm font-medium w-8 text-center">
                                                {item.quantity}
                                            </span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="w-8 h-8 border border-gray-200 rounded-full flex items-center justify-center hover:border-gray-900 transition-colors duration-300"
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>
                            </div>

                            {/* Remove Button */}
                            <button
                                onClick={() => removeFromCart(item.id)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-gray-400 hover:text-red-500"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))
                )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
                <div className="p-6 border-t border-gray-100 space-y-4">
                    {/* Total */}
                    <div className="flex items-center justify-between text-lg">
                        <span className="text-gray-600 font-light">Total</span>
                        <span className="text-gray-900 font-medium text-2xl">
                                    {cartTotal.toFixed(2)}€
                                </span>
                    </div>

                    {/* Actions */}
                    <div className="space-y-3">
                        <button className="w-full bg-black text-white py-4 rounded-full text-sm tracking-widest uppercase font-medium hover:bg-gray-900 transition-colors duration-300">
                            Commander
                        </button>
                        <button
                            onClick={() => setIsCartOpen(false)}
                            className="w-full border-2 border-gray-200 py-4 rounded-full text-sm tracking-widest uppercase font-medium hover:border-gray-900 transition-colors duration-300"
                        >
                            Continuer mes Achats
                        </button>
                    </div>
                </div>
            )}
        </div>
    </div>

    {/* Cart Overlay */}
    {isCartOpen && (
        <div
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 animate-fade-in"
        />
    )}

    {/* CTA Section */}
    <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
                Vous ne trouvez pas ce que vous cherchez ?
            </h2>
            <p className="text-gray-600 mb-8 font-light">
                Notre équipe est à votre disposition pour vous conseiller et créer des pièces sur mesure
            </p>
            <a
            href="/contact"
            className="inline-flex items-center gap-3 px-10 py-4 bg-black text-white rounded-full hover:bg-gray-900 transition-all duration-300"
            >
            <span className="text-sm tracking-widest uppercase font-medium">
                            Contactez-nous
                        </span>
            <ArrowLeft size={18} className="rotate-180" />
        </a>
    </div>
</section>

    <style jsx>{`
                @keyframes slide-in {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                @keyframes fade-in {
                    from {
                        opacity: 0;
                    }
                    to {
                        opacity: 1;
                    }
                }
                .animate-slide-in {
                    animation: slide-in 0.3s ease-out;
                }
                .animate-fade-in {
                    animation: fade-in 0.3s ease-out;
                }
            `}</style>
</div>
);
};

export default ProductsPage;