const Features = () => {
    return (
        <section className="py-16 px-4 md:px-8 lg:px-12" id="features">
            <div className="max-w-[1200px] mx-auto space-y-32">
                {/* Visual AI Conversations */}
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
                    <div className="lg:w-1/2 w-full">
                        <div className="bg-gradient-to-b from-gray-50 to-gray-100 rounded-[3rem] p-10 aspect-square flex items-center justify-center relative overflow-hidden border border-border-soft shadow-inner">
                            <div className="absolute inset-0 flex items-center justify-center gap-1 opacity-20 pointer-events-none">
                                <div className="w-2 h-12 bg-purple-500 rounded-full animate-[pulse_1s_ease-in-out_infinite]"></div>
                                <div className="w-2 h-20 bg-purple-500 rounded-full animate-[pulse_1.2s_ease-in-out_infinite]"></div>
                                <div className="w-2 h-16 bg-purple-500 rounded-full animate-[pulse_0.8s_ease-in-out_infinite]"></div>
                                <div className="w-2 h-24 bg-purple-500 rounded-full animate-[pulse_1.5s_ease-in-out_infinite]"></div>
                                <div className="w-2 h-12 bg-purple-500 rounded-full animate-[pulse_1s_ease-in-out_infinite]"></div>
                            </div>
                            <div className="relative z-10 w-full max-w-[340px]">
                                <div className="bg-white rounded-3xl p-6 shadow-xl mb-6 flex items-center gap-4 animate-float">
                                    <div className="size-12 rounded-full bg-purple-100 flex items-center justify-center shrink-0">
                                        <span className="material-symbols-outlined text-purple-600 text-xl">graphic_eq</span>
                                    </div>
                                    <div className="space-y-2 flex-1">
                                        <div className="h-2.5 bg-gray-100 rounded-full w-3/4"></div>
                                        <div className="h-2.5 bg-gray-100 rounded-full w-1/2"></div>
                                    </div>
                                </div>
                                <div className="bg-black text-white rounded-3xl p-6 shadow-2xl ml-8 relative animate-float" style={{ animationDelay: '1s' }}>
                                    <div className="absolute -right-3 -top-3 bg-green-500 text-[10px] px-3 py-1 rounded-full font-bold shadow-lg border-2 border-white">Listening...</div>
                                    <div className="space-y-3">
                                        <div className="h-2.5 bg-white/20 rounded-full w-full"></div>
                                        <div className="h-2.5 bg-white/20 rounded-full w-5/6"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="lg:w-1/2">
                        <div className="size-14 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mb-8">
                            <span className="material-symbols-outlined text-3xl">mic</span>
                        </div>
                        <h3 className="text-4xl md:text-5xl font-bold mb-6">Live AI Conversations</h3>
                        <p className="text-text-muted text-xl leading-relaxed mb-8">
                            Forget typing. Speak naturally to our advanced voice model. It handles interruptions, asks clarifying questions, and adapts its personality based on the role you're applying for.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-4 text-lg text-text-main font-medium p-3 bg-white rounded-xl border border-gray-100 shadow-sm">
                                <span className="material-symbols-outlined text-green-500">check_circle</span>
                                Sub-second latency response
                            </li>
                            <li className="flex items-center gap-4 text-lg text-text-main font-medium p-3 bg-white rounded-xl border border-gray-100 shadow-sm">
                                <span className="material-symbols-outlined text-green-500">check_circle</span>
                                Context-aware follow-ups
                            </li>
                            <li className="flex items-center gap-4 text-lg text-text-main font-medium p-3 bg-white rounded-xl border border-gray-100 shadow-sm">
                                <span className="material-symbols-outlined text-green-500">check_circle</span>
                                Realistic filler words & pauses
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Scorecard breakdown */}
                <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-24">
                    <div className="lg:w-1/2 w-full">
                        <div className="bg-gradient-to-b from-gray-50 to-gray-100 rounded-[3rem] p-10 aspect-square flex items-center justify-center relative overflow-hidden border border-border-soft shadow-inner">
                            <div className="bg-white rounded-3xl w-full max-w-sm shadow-2xl p-8 relative z-10 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                                <div className="flex justify-between items-end mb-8">
                                    <div>
                                        <div className="text-sm text-gray-400 font-bold uppercase tracking-wider mb-1">Overall Score</div>
                                        <div className="text-5xl font-bold text-black tracking-tight">88<span className="text-xl text-gray-400 font-medium">/100</span></div>
                                    </div>
                                    <div className="text-green-700 bg-green-100 px-4 py-2 rounded-xl text-sm font-bold shadow-sm">+12% vs last time</div>
                                </div>
                                <div className="space-y-6">
                                    <div>
                                        <div className="flex justify-between text-base font-bold mb-2">
                                            <span>Clarity</span>
                                            <span>92%</span>
                                        </div>
                                        <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                                            <div className="bg-black h-3 rounded-full w-[92%] transition-all duration-1000 delay-300"></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-base font-bold mb-2">
                                            <span>Relevance</span>
                                            <span>85%</span>
                                        </div>
                                        <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                                            <div className="bg-gray-400 h-3 rounded-full w-[85%]"></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-base font-bold mb-2">
                                            <span>Confidence</span>
                                            <span>78%</span>
                                        </div>
                                        <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                                            <div className="bg-gray-400 h-3 rounded-full w-[78%]"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="lg:w-1/2">
                        <div className="size-14 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mb-8">
                            <span className="material-symbols-outlined text-3xl">analytics</span>
                        </div>
                        <h3 className="text-4xl md:text-5xl font-bold mb-6">Deep Performance Breakdown</h3>
                        <p className="text-text-muted text-xl leading-relaxed mb-8">
                            "You did good" isn't helpful. We break down your answer into 12 data points including keyword usage, STAR method adherence, pacing, and filler word frequency.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-4 text-lg text-text-main font-medium p-3 bg-white rounded-xl border border-gray-100 shadow-sm">
                                <span className="material-symbols-outlined text-green-500">check_circle</span>
                                Actionable improvement tips
                            </li>
                            <li className="flex items-center gap-4 text-lg text-text-main font-medium p-3 bg-white rounded-xl border border-gray-100 shadow-sm">
                                <span className="material-symbols-outlined text-green-500">check_circle</span>
                                Benchmark against top candidates
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Tracks */}
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
                    <div className="lg:w-1/2 w-full">
                        <div className="bg-gradient-to-b from-gray-50 to-gray-100 rounded-[3rem] p-10 aspect-square flex items-center justify-center relative overflow-hidden border border-border-soft shadow-inner">
                            <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                                <div className="bg-white p-5 rounded-2xl shadow-md border border-gray-100 flex flex-col gap-3 hover:-translate-y-1 transition-transform cursor-default">
                                    <span className="material-symbols-outlined text-blue-500 text-3xl">code</span>
                                    <span className="font-bold text-base">Software Eng</span>
                                </div>
                                <div className="bg-white p-5 rounded-2xl shadow-md border border-gray-100 flex flex-col gap-3 hover:-translate-y-1 transition-transform cursor-default">
                                    <span className="material-symbols-outlined text-purple-500 text-3xl">inventory_2</span>
                                    <span className="font-bold text-base">Product Mgmt</span>
                                </div>
                                <div className="bg-white p-5 rounded-2xl shadow-md border border-gray-100 flex flex-col gap-3 hover:-translate-y-1 transition-transform cursor-default">
                                    <span className="material-symbols-outlined text-pink-500 text-3xl">campaign</span>
                                    <span className="font-bold text-base">Marketing</span>
                                </div>
                                <div className="bg-white p-5 rounded-2xl shadow-md border border-gray-100 flex flex-col gap-3 hover:-translate-y-1 transition-transform cursor-default">
                                    <span className="material-symbols-outlined text-green-500 text-3xl">attach_money</span>
                                    <span className="font-bold text-base">Sales</span>
                                </div>
                                <div className="col-span-2 bg-black text-white p-5 rounded-2xl shadow-lg flex justify-between items-center group cursor-pointer hover:bg-gray-900 transition-colors">
                                    <span className="font-bold text-base">+ 10 More Roles</span>
                                    <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="lg:w-1/2">
                        <div className="size-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-8">
                            <span className="material-symbols-outlined text-3xl">work</span>
                        </div>
                        <h3 className="text-4xl md:text-5xl font-bold mb-6">14+ Specialized Career Tracks</h3>
                        <p className="text-text-muted text-xl leading-relaxed mb-8">
                            Tailored question banks derived from real interviews at FAANG and Fortune 500 companies. Whether you are coding or selling, we have the scenario.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
