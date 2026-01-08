const WaitlistBenefits = () => {
    return (
        <section className="py-12 px-4 md:px-8 lg:px-12" id="why-join">
            <div className="max-w-[1200px] mx-auto">
                <div className="text-center mb-16">
                    <span className="text-purple-600 font-bold tracking-wider uppercase text-xs bg-purple-50 px-3 py-1 rounded-full mb-3 inline-block border border-purple-100">Waitlist Benefits</span>
                    <h2 className="text-4xl font-bold text-text-main mt-2">Why Join Before Launch?</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-10 rounded-[2.5rem] border border-border-soft hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden">
                        <div className="absolute -right-10 -top-10 bg-green-50 w-40 h-40 rounded-full group-hover:scale-150 transition-transform duration-500 ease-out z-0"></div>
                        <div className="relative z-10">
                            <div className="size-16 rounded-2xl bg-gradient-to-br from-green-100 to-emerald-50 flex items-center justify-center mb-8 text-green-700 shadow-sm group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-4xl">savings</span>
                            </div>
                            <h3 className="text-2xl font-bold mb-3">Locked Pricing</h3>
                            <p className="text-text-muted text-base leading-relaxed">Early access members lock in the pre-launch rate of <span className="text-green-600 font-bold">₹999</span>. Save 40% instantly before public pricing hits.</p>
                        </div>
                    </div>
                    <div className="bg-white p-10 rounded-[2.5rem] border border-border-soft hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden">
                        <div className="absolute -right-10 -top-10 bg-purple-50 w-40 h-40 rounded-full group-hover:scale-150 transition-transform duration-500 ease-out z-0"></div>
                        <div className="relative z-10">
                            <div className="size-16 rounded-2xl bg-gradient-to-br from-purple-100 to-indigo-50 flex items-center justify-center mb-8 text-purple-700 shadow-sm group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-4xl">card_giftcard</span>
                            </div>
                            <h3 className="text-2xl font-bold mb-3">Free Interview Round</h3>
                            <p className="text-text-muted text-base leading-relaxed">Get 1 complimentary mock interview credit just for signing up. No credit card needed to test the AI.</p>
                        </div>
                    </div>
                    <div className="bg-white p-10 rounded-[2.5rem] border border-border-soft hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden">
                        <div className="absolute -right-10 -top-10 bg-orange-50 w-40 h-40 rounded-full group-hover:scale-150 transition-transform duration-500 ease-out z-0"></div>
                        <div className="relative z-10">
                            <div className="size-16 rounded-2xl bg-gradient-to-br from-orange-100 to-amber-50 flex items-center justify-center mb-8 text-orange-700 shadow-sm group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-4xl">rocket_launch</span>
                            </div>
                            <h3 className="text-2xl font-bold mb-3">Priority Access</h3>
                            <p className="text-text-muted text-base leading-relaxed">Skip the queue on launch day. Get instant access to our servers when traffic spikes on Jan 15.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WaitlistBenefits;
