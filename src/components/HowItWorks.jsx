const HowItWorks = () => {
    return (
        <section className="py-20 px-4 md:px-8 lg:px-12 bg-white rounded-[3rem] border border-border-soft" id="how-it-works">
            <div className="max-w-[1200px] mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-text-main">How It Works</h2>
                    <p className="text-text-muted mt-3 text-lg">Get ready in 3 simple steps.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    <div className="hidden md:block absolute top-16 left-[20%] right-[20%] border-t-2 border-dashed border-gray-200 -z-0"></div>
                    <div className="flex flex-col items-center text-center gap-8 relative z-10 group">
                        <div className="size-32 rounded-[2rem] bg-white border-4 border-border-soft flex items-center justify-center shadow-lg group-hover:-translate-y-2 transition-transform duration-300 group-hover:border-black group-hover:shadow-xl">
                            <span className="material-symbols-outlined text-black text-5xl">person_search</span>
                        </div>
                        <div className="bg-background-main p-8 rounded-[2rem] border border-border-soft shadow-sm w-full h-full flex flex-col items-center">
                            <div className="text-[10px] font-bold bg-black text-white px-3 py-1 rounded-full w-fit mb-4 tracking-widest">STEP 1</div>
                            <h3 className="text-2xl font-bold text-text-main mb-3">Join Waitlist</h3>
                            <p className="text-base text-text-muted">Secure your spot and get your exclusive discount code.</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-center text-center gap-8 relative z-10 group">
                        <div className="size-32 rounded-[2rem] bg-black flex items-center justify-center shadow-lg group-hover:-translate-y-2 transition-transform duration-300 group-hover:scale-105">
                            <span className="material-symbols-outlined text-white text-5xl">mail</span>
                        </div>
                        <div className="bg-background-main p-8 rounded-[2rem] border border-border-soft shadow-sm w-full h-full flex flex-col items-center">
                            <div className="text-[10px] font-bold bg-black text-white px-3 py-1 rounded-full w-fit mb-4 tracking-widest">STEP 2</div>
                            <h3 className="text-2xl font-bold text-text-main mb-3">Receive Access</h3>
                            <p className="text-base text-text-muted">On Jan 15, check your email for the activation link.</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-center text-center gap-8 relative z-10 group">
                        <div className="size-32 rounded-[2rem] bg-white border-4 border-border-soft flex items-center justify-center shadow-lg group-hover:-translate-y-2 transition-transform duration-300 group-hover:border-black group-hover:shadow-xl">
                            <span className="material-symbols-outlined text-black text-5xl">rocket_launch</span>
                        </div>
                        <div className="bg-background-main p-8 rounded-[2rem] border border-border-soft shadow-sm w-full h-full flex flex-col items-center">
                            <div className="text-[10px] font-bold bg-black text-white px-3 py-1 rounded-full w-fit mb-4 tracking-widest">STEP 3</div>
                            <h3 className="text-2xl font-bold text-text-main mb-3">Start Practicing</h3>
                            <p className="text-base text-text-muted">Use your Role Pass to begin AI simulations immediately.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
