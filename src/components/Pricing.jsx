import { useState, useEffect } from 'react';

const Pricing = () => {
    const [pricing, setPricing] = useState({
        currency: 'USD',
        rate: 1,
        symbol: '$',
        loading: true
    });

    useEffect(() => {
        const fetchPricing = async () => {
            try {
                // 1. Get user's currency
                const ipResponse = await fetch('https://ipapi.co/json/');
                const ipData = await ipResponse.json();
                const userCurrency = ipData.currency || 'USD';

                // 2. Get exchange rates if not USD
                let rate = 1;
                if (userCurrency !== 'USD') {
                    const rateResponse = await fetch('https://open.er-api.com/v6/latest/USD');
                    const rateData = await rateResponse.json();
                    rate = rateData.rates[userCurrency] || 1;
                }

                setPricing({
                    currency: userCurrency,
                    rate: rate,
                    loading: false
                });
            } catch (error) {
                console.error("Failed to fetch currency/rates:", error);
                setPricing(prev => ({ ...prev, loading: false }));
            }
        };

        fetchPricing();
    }, []);

    const formatPrice = (usdAmount, decimals = 0) => {
        const amount = usdAmount * pricing.rate;
        return new Intl.NumberFormat(undefined, {
            style: 'currency',
            currency: pricing.currency,
            maximumFractionDigits: decimals,
        }).format(amount);
    };

    // Base values in USD
    const standardPrice = 29.99;
    const standardOffer = 5;
    const rolePassBase = 10;
    const rolePassOffer = 5;
    const elitePrice = 59.99;
    const eliteOffer = 5;

    return (
        <section className="py-20 px-4 md:px-8 lg:px-12 bg-background-main border-y border-border-soft" id="pricing">
            <div className="max-w-[1200px] mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-text-main mb-4">Secure Early Access</h2>
                    <p className="text-text-muted text-lg">Prices will increase to standard rates after Jan 15th launch.</p>
                </div>
                <div className="flex flex-col lg:flex-row justify-center items-end gap-6">
                    {/* Standard Pro (Disabled) */}
                    <div className="w-full max-w-sm opacity-60 grayscale pointer-events-none select-none transform scale-95 origin-bottom-right lg:origin-bottom-right">
                        <div className="bg-white rounded-[2rem] p-8 border border-border-soft flex flex-col h-full relative overflow-hidden min-h-[480px]">
                            <div className="absolute inset-0 bg-gray-50/50 z-10 flex items-center justify-center">
                                <span className="bg-gray-200 text-gray-600 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">Unlocks Jan 15</span>
                            </div>
                            <h3 className="text-xl font-bold text-text-main mb-2 mt-2">Standard Pro</h3>
                            <div className="flex items-baseline gap-1 mb-2">
                                <span className="text-4xl font-bold text-text-main">{pricing.loading ? '...' : formatPrice(standardOffer)}</span>
                                <span className="text-sm text-gray-400 line-through ml-2">{pricing.loading ? '' : formatPrice(standardPrice)}</span>
                            </div>
                            <p className="text-xs text-text-muted mb-8 italic">Waitlist Offer • Unlocks Jan 15</p>
                            <div className="space-y-4 mb-8 flex-1">
                                <div className="h-2 w-full bg-gray-100 rounded"></div>
                                <div className="h-2 w-3/4 bg-gray-100 rounded"></div>
                                <div className="h-2 w-5/6 bg-gray-100 rounded"></div>
                            </div>
                            <button className="w-full bg-gray-100 text-gray-400 font-bold py-4 rounded-xl">Coming Soon</button>
                        </div>
                    </div>

                    {/* Role Pass (Active) */}
                    <div className="w-full max-w-md relative z-20 -my-4 lg:-my-8 text-left">
                        <div className="bg-black text-white rounded-[2.5rem] p-10 border-2 border-accent-green flex flex-col shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-green-400 via-green-500 to-green-400"></div>
                            <div className="absolute -top-5 inset-x-0 flex justify-center">
                                <span className="bg-accent-green text-green-900 text-xs font-bold px-5 py-2 rounded-full uppercase tracking-wider border border-green-200 shadow-glow">Waitlist Exclusive</span>
                            </div>
                            <div className="flex justify-between items-start mt-6">
                                <div>
                                    <h3 className="text-3xl font-bold mb-2">Role Pass</h3>
                                    <p className="text-gray-400 text-sm font-medium">Lifetime access to 1 Role Track</p>
                                </div>
                                <div className="bg-white/10 p-3 rounded-xl border border-white/10">
                                    <span className="material-symbols-outlined text-accent-green text-2xl">lock_open</span>
                                </div>
                            </div>
                            <div className="my-8 pt-8 border-t border-white/10">
                                <div className="flex items-baseline gap-3">
                                    <span className="text-6xl font-extrabold tracking-tight">
                                        {pricing.loading ? '...' : formatPrice(rolePassOffer)}
                                    </span>
                                    <span className="text-xl text-gray-500 line-through decoration-red-500 decoration-2 font-bold">
                                        {pricing.loading ? '...' : formatPrice(rolePassBase)}
                                    </span>
                                </div>
                                <p className="text-green-400 text-sm font-bold mt-3 flex items-center gap-2">
                                    <span className="size-2 rounded-full bg-green-500 animate-pulse"></span>
                                    Save 50% • Offer ends Jan 15
                                </p>
                            </div>
                            <div className="space-y-5 mb-10 flex-1">
                                <div className="flex items-center gap-4 text-base">
                                    <span className="material-symbols-outlined text-accent-green text-xl shrink-0">check_circle</span>
                                    <span>Unlimited AI Interviews (1 Role)</span>
                                </div>
                                <div className="flex items-center gap-4 text-base">
                                    <span className="material-symbols-outlined text-accent-green text-xl shrink-0">check_circle</span>
                                    <span>Detailed Performance Analytics</span>
                                </div>
                                <div className="flex items-center gap-4 text-base">
                                    <span className="material-symbols-outlined text-accent-green text-xl shrink-0">check_circle</span>
                                    <span>Priority Support Badge</span>
                                </div>
                                <div className="flex items-center gap-4 text-base">
                                    <span className="material-symbols-outlined text-accent-green text-xl shrink-0">check_circle</span>
                                    <span>Access to Beta Features</span>
                                </div>
                            </div>
                            <button className="w-full bg-accent-green text-green-900 font-extrabold text-lg py-5 rounded-2xl hover:bg-white hover:scale-[1.02] transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-green-900/20 group">
                                Lock This Price Now
                                <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </button>
                            <p className="text-[11px] text-center text-gray-500 mt-5 font-medium uppercase tracking-wide">No payment required today. Reserve your code.</p>
                        </div>
                    </div>

                    {/* Elite Yearly (Disabled) */}
                    <div className="w-full max-w-sm opacity-60 grayscale pointer-events-none select-none transform scale-95 origin-bottom-left lg:origin-bottom-left">
                        <div className="bg-white rounded-[2rem] p-8 border border-border-soft flex flex-col h-full relative overflow-hidden min-h-[480px]">
                            <div className="absolute inset-0 bg-gray-50/50 z-10 flex items-center justify-center">
                                <span className="bg-gray-200 text-gray-600 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">Unlocks Jan 15</span>
                            </div>
                            <h3 className="text-xl font-bold text-text-main mb-2 mt-2">Elite Yearly</h3>
                            <div className="flex items-baseline gap-1 mb-2">
                                <span className="text-4xl font-bold text-text-main">{pricing.loading ? '...' : formatPrice(eliteOffer)}</span>
                                <span className="text-sm text-gray-400 line-through ml-2">{pricing.loading ? '' : formatPrice(elitePrice)}</span>
                            </div>
                            <p className="text-xs text-text-muted mb-8 italic">Waitlist Offer • Unlocks Jan 15</p>
                            <div className="space-y-4 mb-8 flex-1">
                                <div className="h-2 w-full bg-gray-100 rounded"></div>
                                <div className="h-2 w-3/4 bg-gray-100 rounded"></div>
                                <div className="h-2 w-5/6 bg-gray-100 rounded"></div>
                            </div>
                            <button className="w-full bg-gray-100 text-gray-400 font-bold py-4 rounded-xl">Coming Soon</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
