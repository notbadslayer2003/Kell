'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, ShoppingBag, CreditCard, Truck, MapPin, Mail, Phone, User, Lock, Check, Package } from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

// Initialiser Stripe (remplace par ta clé publique)
const stripePromise = loadStripe('pk_test_YOUR_PUBLISHABLE_KEY');

const CheckoutPage = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [isVisible, setIsVisible] = useState(false);
    const [orderComplete, setOrderComplete] = useState(false);

    // Données du formulaire
    const [formData, setFormData] = useState({
        // Informations personnelles
        firstName: '',
        lastName: '',
        email: '',
        phone: '',

        // Adresse de livraison
        address: '',
        city: '',
        postalCode: '',
        country: 'Belgique',

        // Adresse de facturation
        billingDifferent: false,
        billingAddress: '',
        billingCity: '',
        billingPostalCode: '',
        billingCountry: 'Belgique',

        // Livraison
        shippingMethod: 'standard',

        // Notes
        orderNotes: ''
    });

    // Simuler un panier (à remplacer par les vraies données)
    const cartItems = [
        {
            id: 1,
            name: 'Collier Éternité',
            price: 299,
            quantity: 1,
            image: '/images/product1.jpg'
        },
        {
            id: 2,
            name: 'Bracelet Lumière',
            price: 159,
            quantity: 2,
            image: '/images/product2.jpg'
        }
    ];

    const shippingMethods = [
        {
            id: 'standard',
            name: 'Livraison Standard',
            description: '5-7 jours ouvrés',
            price: 9.99
        },
        {
            id: 'express',
            name: 'Livraison Express',
            description: '2-3 jours ouvrés',
            price: 19.99
        },
        {
            id: 'premium',
            name: 'Livraison Premium',
            description: 'Lendemain avant 12h',
            price: 29.99
        }
    ];

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const selectedShipping = shippingMethods.find(m => m.id === formData.shippingMethod);
    const shippingCost = selectedShipping ? selectedShipping.price : 0;
    const tax = (subtotal + shippingCost) * 0.21; // TVA 21%
    const total = subtotal + shippingCost + tax;

    const steps = [
        { number: 1, title: 'Informations', icon: User },
        { number: 2, title: 'Livraison', icon: Truck },
        { number: 3, title: 'Paiement', icon: CreditCard }
    ];

    const goToNextStep = () => {
        if (currentStep < 3) {
            setCurrentStep(currentStep + 1);
        }
    };

    const goToPreviousStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Header */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex items-center justify-between">
                    <a
                    href="/products"
                    className="flex items-center gap-3 text-gray-600 hover:text-black transition-colors duration-300 group"
                    >
                    <div className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center group-hover:border-black transition-colors duration-300">
                        <ArrowLeft size={18} />
                    </div>
                    <span className="text-sm tracking-wide hidden md:block">Retour aux produits</span>
                </a>

                <h1 className="text-2xl md:text-3xl tracking-[0.3em] font-light">
                    KELLBOUTIQUE
                </h1>

                <div className="flex items-center gap-2 text-gray-600">
                    <Lock size={16} />
                    <span className="text-sm hidden md:block">Paiement sécurisé</span>
                </div>
        </div>
</header>

    {/* Progress Steps */}
    <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-4xl mx-auto px-6">
            <div className="flex items-center justify-between">
                {steps.map((step, index) => {
                    const Icon = step.icon;
                    const isActive = currentStep === step.number;
                    const isCompleted = currentStep > step.number;

                    return (
                        <React.Fragment key={step.number}>
                            <div className="flex flex-col items-center gap-3 flex-1">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                                    isCompleted
                                        ? 'bg-green-500 text-white'
                                        : isActive
                                            ? 'bg-black text-white'
                                            : 'bg-gray-200 text-gray-400'
                                }`}>
                                    {isCompleted ? <Check size={20} /> : <Icon size={20} />}
                                </div>
                                <div className="text-center">
                                    <p className={`text-xs tracking-widest uppercase ${
                                        isActive ? 'text-black font-medium' : 'text-gray-400'
                                    }`}>
                                        {step.title}
                                    </p>
                                </div>
                            </div>

                            {index < steps.length - 1 && (
                                <div className={`flex-1 h-px transition-colors duration-300 ${
                                    currentStep > step.number ? 'bg-green-500' : 'bg-gray-200'
                                }`} />
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    </div>

    {/* Main Content */}
    {!orderComplete ? (
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
            <div className="grid lg:grid-cols-3 gap-12">

                {/* Left Column - Forms */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Step 1: Informations */}
                    {currentStep === 1 && (
                        <div className={`bg-white rounded-2xl p-8 shadow-sm transition-all duration-700 ${
                            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                        }`}>
                            <h2 className="text-2xl font-light text-gray-900 mb-6 flex items-center gap-3">
                                <User size={24} />
                                Informations Personnelles
                            </h2>

                            <div className="space-y-6">
                                {/* Nom & Prénom */}
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 text-xs tracking-widest uppercase mb-3">
                                            Prénom *
                                        </label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors duration-300 font-light"
                                            placeholder="Jean"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 text-xs tracking-widest uppercase mb-3">
                                            Nom *
                                        </label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors duration-300 font-light"
                                            placeholder="Dupont"
                                        />
                                    </div>
                                </div>

                                {/* Email & Téléphone */}
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 text-xs tracking-widest uppercase mb-3">
                                            Email *
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors duration-300 font-light"
                                            placeholder="jean@example.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 text-xs tracking-widest uppercase mb-3">
                                            Téléphone *
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors duration-300 font-light"
                                            placeholder="+32 123 456 789"
                                        />
                                    </div>
                                </div>

                                {/* Adresse */}
                                <div>
                                    <label className="block text-gray-700 text-xs tracking-widest uppercase mb-3">
                                        Adresse de Livraison *
                                    </label>
                                    <input
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors duration-300 font-light"
                                        placeholder="123 Rue de la Mode"
                                    />
                                </div>

                                {/* Ville, Code Postal, Pays */}
                                <div className="grid md:grid-cols-3 gap-6">
                                    <div>
                                        <label className="block text-gray-700 text-xs tracking-widest uppercase mb-3">
                                            Ville *
                                        </label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={formData.city}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors duration-300 font-light"
                                            placeholder="Bruxelles"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 text-xs tracking-widest uppercase mb-3">
                                            Code Postal *
                                        </label>
                                        <input
                                            type="text"
                                            name="postalCode"
                                            value={formData.postalCode}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors duration-300 font-light"
                                            placeholder="1000"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 text-xs tracking-widest uppercase mb-3">
                                            Pays *
                                        </label>
                                        <select
                                            name="country"
                                            value={formData.country}
                                            onChange={handleInputChange}
                                            className="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors duration-300 font-light appearance-none bg-white cursor-pointer"
                                        >
                                            <option>Belgique</option>
                                            <option>France</option>
                                            <option>Luxembourg</option>
                                            <option>Pays-Bas</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Adresse de facturation différente */}
                                <div className="pt-4">
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="billingDifferent"
                                            checked={formData.billingDifferent}
                                            onChange={handleInputChange}
                                            className="w-5 h-5 rounded border-gray-300"
                                        />
                                        <span className="text-sm text-gray-700">
                                                    Utiliser une adresse de facturation différente
                                                </span>
                                    </label>
                                </div>

                                {/* Adresse de facturation (si différente) */}
                                {formData.billingDifferent && (
                                    <div className="space-y-6 pt-6 border-t border-gray-100">
                                        <h3 className="text-lg font-light text-gray-900">
                                            Adresse de Facturation
                                        </h3>

                                        <input
                                            type="text"
                                            name="billingAddress"
                                            value={formData.billingAddress}
                                            onChange={handleInputChange}
                                            className="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors duration-300 font-light"
                                            placeholder="Adresse de facturation"
                                        />

                                        <div className="grid md:grid-cols-3 gap-6">
                                            <input
                                                type="text"
                                                name="billingCity"
                                                value={formData.billingCity}
                                                onChange={handleInputChange}
                                                className="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors duration-300 font-light"
                                                placeholder="Ville"
                                            />
                                            <input
                                                type="text"
                                                name="billingPostalCode"
                                                value={formData.billingPostalCode}
                                                onChange={handleInputChange}
                                                className="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors duration-300 font-light"
                                                placeholder="Code postal"
                                            />
                                            <select
                                                name="billingCountry"
                                                value={formData.billingCountry}
                                                onChange={handleInputChange}
                                                className="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors duration-300 font-light appearance-none bg-white"
                                            >
                                                <option>Belgique</option>
                                                <option>France</option>
                                                <option>Luxembourg</option>
                                                <option>Pays-Bas</option>
                                            </select>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Step 2: Livraison */}
                    {currentStep === 2 && (
                        <div className={`bg-white rounded-2xl p-8 shadow-sm transition-all duration-700 ${
                            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                        }`}>
                            <h2 className="text-2xl font-light text-gray-900 mb-6 flex items-center gap-3">
                                <Truck size={24} />
                                Mode de Livraison
                            </h2>

                            <div className="space-y-4">
                                {shippingMethods.map((method) => (
                                    <label
                                        key={method.id}
                                        className={`flex items-center gap-4 p-6 border-2 rounded-lg cursor-pointer transition-all duration-300 ${
                                            formData.shippingMethod === method.id
                                                ? 'border-black bg-gray-50'
                                                : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="shippingMethod"
                                            value={method.id}
                                            checked={formData.shippingMethod === method.id}
                                            onChange={handleInputChange}
                                            className="w-5 h-5"
                                        />
                                        <div className="flex-1">
                                            <p className="text-gray-900 font-medium mb-1">
                                                {method.name}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                {method.description}
                                            </p>
                                        </div>
                                        <p className="text-gray-900 font-medium">
                                            {method.price.toFixed(2)}€
                                        </p>
                                    </label>
                                ))}
                            </div>

                            {/* Notes de commande */}
                            <div className="mt-8">
                                <label className="block text-gray-700 text-xs tracking-widest uppercase mb-3">
                                    Notes de commande (optionnel)
                                </label>
                                <textarea
                                    name="orderNotes"
                                    value={formData.orderNotes}
                                    onChange={handleInputChange}
                                    rows="4"
                                    className="w-full px-6 py-4 border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors duration-300 resize-none font-light"
                                    placeholder="Instructions spéciales pour la livraison..."
                                />
                            </div>
                        </div>
                    )}

                    {/* Step 3: Paiement */}
                    {currentStep === 3 && (
                        <div className={`bg-white rounded-2xl p-8 shadow-sm transition-all duration-700 ${
                            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                        }`}>
                            <h2 className="text-2xl font-light text-gray-900 mb-6 flex items-center gap-3">
                                <CreditCard size={24} />
                                Paiement Sécurisé
                            </h2>

                            <Elements stripe={stripePromise}>
                                <PaymentForm
                                    total={total}
                                    onSuccess={() => setOrderComplete(true)}
                                />
                            </Elements>

                            {/* Security Badges */}
                            <div className="mt-8 pt-8 border-t border-gray-100">
                                <div className="flex items-center justify-center gap-8 text-gray-400">
                                    <div className="flex items-center gap-2">
                                        <Lock size={16} />
                                        <span className="text-xs">Paiement sécurisé SSL</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Check size={16} />
                                        <span className="text-xs">Protection acheteur</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex items-center justify-between pt-6">
                        {currentStep > 1 && (
                            <button
                                onClick={goToPreviousStep}
                                className="flex items-center gap-2 px-8 py-3 border-2 border-gray-200 rounded-full hover:border-black transition-colors duration-300"
                            >
                                <ArrowLeft size={18} />
                                <span className="text-sm tracking-wide">Retour</span>
                            </button>
                        )}

                        {currentStep < 3 && (
                            <button
                                onClick={goToNextStep}
                                className="ml-auto flex items-center gap-2 px-8 py-3 bg-black text-white rounded-full hover:bg-gray-900 transition-colors duration-300"
                            >
                                        <span className="text-sm tracking-widest uppercase font-medium">
                                            Continuer
                                        </span>
                                <ArrowLeft size={18} className="rotate-180" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Right Column - Order Summary */}
                <div className="lg:col-span-1">
                    <div className={`bg-white rounded-2xl p-8 shadow-sm sticky top-32 transition-all duration-700 delay-200 ${
                        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                    }`}>
                        <h2 className="text-xl font-light text-gray-900 mb-6 flex items-center gap-3">
                            <Package size={20} />
                            Récapitulatif
                        </h2>

                        {/* Cart Items */}
                        <div className="space-y-4 mb-6 pb-6 border-b border-gray-100">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex gap-4">
                                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0 flex items-center justify-center">
                                        <ShoppingBag size={24} className="text-gray-300" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-sm text-gray-900 font-light truncate">
                                            {item.name}
                                        </h3>
                                        <p className="text-xs text-gray-500 mt-1">
                                            Quantité: {item.quantity}
                                        </p>
                                    </div>
                                    <p className="text-sm text-gray-900 font-medium">
                                        {(item.price * item.quantity).toFixed(2)}€
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Price Breakdown */}
                        <div className="space-y-3 mb-6 pb-6 border-b border-gray-100">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Sous-total</span>
                                <span className="text-gray-900">{subtotal.toFixed(2)}€</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Livraison</span>
                                <span className="text-gray-900">{shippingCost.toFixed(2)}€</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">TVA (21%)</span>
                                <span className="text-gray-900">{tax.toFixed(2)}€</span>
                            </div>
                        </div>

                        {/* Total */}
                        <div className="flex justify-between items-center text-lg mb-6">
                            <span className="text-gray-900 font-light">Total</span>
                            <span className="text-gray-900 font-medium text-2xl">
                                        {total.toFixed(2)}€
                                    </span>
                        </div>

                        {/* Trust Badges */}
                        <div className="space-y-3 pt-6 border-t border-gray-100">
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <Check size={16} className="text-green-600" />
                                </div>
                                <span>Garantie satisfaction 30 jours</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <Truck size={16} className="text-blue-600" />
                                </div>
                                <span>Livraison suivie et assurée</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <Lock size={16} className="text-purple-600" />
                                </div>
                                <span>Paiement 100% sécurisé</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ) : (
        <OrderConfirmation />
    )}
</div>
);
};

// Composant de formulaire de paiement Stripe
const PaymentForm = ({ total, onSuccess }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) {
            return;
        }

        setProcessing(true);
        setError(null);

        const cardElement = elements.getElement(CardElement);

        // Créer le payment method
        const { error: stripeError, paymentMethod } = await stripe.createPaymentMethod({
            type: 'card',
            card: cardElement,
        });

        if (stripeError) {
            setError(stripeError.message);
            setProcessing(false);
            return;
        }

        // Ici, tu enverrais normalement paymentMethod.id à ton backend
        // pour créer un PaymentIntent et confirmer le paiement

        // Simulation de paiement réussi
        setTimeout(() => {
            setProcessing(false);
            onSuccess();
        }, 2000);
    };

    const CARD_ELEMENT_OPTIONS = {
        style: {
            base: {
                fontSize: '16px',
                color: '#1f2937',
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                '::placeholder': {
                    color: '#9ca3af',
                },
                padding: '12px',
            },
            invalid: {
                color: '#ef4444',
            },
        },
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label className="block text-gray-700 text-xs tracking-widest uppercase mb-3">
                    Informations de Carte
                </label>
                <div className="p-4 border border-gray-200 rounded-lg focus-within:border-black transition-colors duration-300">
                    <CardElement options={CARD_ELEMENT_OPTIONS} />
                </div>
            </div>

            {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-600">{error}</p>
                </div>
            )}

            <button
                type="submit"
                disabled={!stripe || processing}
                className="w-full bg-black text-white py-4 rounded-full text-sm tracking-widest uppercase font-medium hover:bg-gray-900 transition-colors duration-300 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
                {processing ? (
                    <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Traitement en cours...</span>
                    </>
                ) : (
                    <>
                        <Lock size={18} />
                        <span>Payer {total.toFixed(2)}€</span>
                    </>
                )}
            </button>

            <p className="text-xs text-gray-500 text-center">
                Vos informations de paiement sont cryptées et sécurisées par Stripe
            </p>
        </form>
    );
};

// Composant de confirmation de commande
const OrderConfirmation = () => {
    const orderNumber = `KB${Date.now().toString().slice(-8)}`;

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-6">
            <div className="max-w-2xl w-full text-center space-y-8 animate-fade-in">
                {/* Success Icon */}
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                    <Check size={40} className="text-white" />
                </div>

                {/* Message */}
                <div>
                    <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">
                        Commande Confirmée !
                    </h1>
                    <p className="text-gray-600 text-lg font-light">
                        Merci pour votre commande. Vous allez recevoir un email de confirmation.
                    </p>
                </div>

                {/* Order Number */}
                <div className="bg-gray-50 rounded-lg p-6">
                    <p className="text-gray-500 text-xs tracking-widest uppercase mb-2">
                        Numéro de commande
                    </p>
                    <p className="text-2xl font-light text-gray-900 tracking-wider">
                        {orderNumber}
                    </p>
                </div>

                {/* Info Cards */}
                <div className="grid md:grid-cols-3 gap-6 pt-8">
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                        <Mail size={32} className="text-gray-400 mx-auto mb-3" />
                        <p className="text-sm text-gray-900 font-medium mb-1">Email envoyé</p>
                        <p className="text-xs text-gray-500">Vérifiez votre boîte mail</p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                        <Truck size={32} className="text-gray-400 mx-auto mb-3" />
                        <p className="text-sm text-gray-900 font-medium mb-1">Expédition</p>
                        <p className="text-xs text-gray-500">2-3 jours ouvrés</p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                        <Package size={32} className="text-gray-400 mx-auto mb-3" />
                        <p className="text-sm text-gray-900 font-medium mb-1">Suivi</p>
                        <p className="text-xs text-gray-500">Lien dans l'email</p>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                <a
                    href="/"
                    className="px-8 py-3 bg-black text-white rounded-full text-sm tracking-widest uppercase font-medium hover:bg-gray-900 transition-colors duration-300"
                    >
                    Retour à l'Accueil
                </a>
                <a
                href="/products"
                className="px-8 py-3 border-2 border-gray-200 rounded-full text-sm tracking-widest uppercase font-medium hover:border-black transition-colors duration-300"
                >
                Continuer mes Achats
            </a>
        </div>
</div>
</div>
);
};

export default CheckoutPage;