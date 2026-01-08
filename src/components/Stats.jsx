const Stats = () => {
    return (
        <section className="py-20 px-4 md:px-8 lg:px-12 bg-white rounded-[3rem] border border-border-soft mb-8">
            <div className="max-w-[1400px] mx-auto">
                <div className="mb-16 md:flex md:justify-between md:items-end border-b border-gray-100 pb-8">
                    <div className="md:w-2/3">
                        <h2 className="text-5xl font-bold text-text-main mb-6 leading-tight">Not just another <br />text chatbot.</h2>
                        <p className="text-text-muted text-xl max-w-xl">Most prep tools give you generic text answers. Mockly is built differently to simulate the actual pressure of a live interview.</p>
                    </div>
                    <div className="mt-6 md:mt-0">
                        <a className="inline-flex items-center gap-2 text-base font-bold text-black border-b-2 border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors" href="#features">
                            See Detailed Features
                            <span className="material-symbols-outlined text-sm">arrow_downward</span>
                        </a>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-[#FADADD]/20 p-10 rounded-[2.5rem] border border-transparent hover:border-[#FADADD] transition-all group">
                        <div className="size-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-4xl text-pink-500">record_voice_over</span>
                        </div>
                        <h3 className="text-3xl font-bold mb-4">Real Conversations</h3>
                        <p className="text-text-muted text-lg leading-relaxed mb-6">Experience voice-first interactions. Our AI listens to your tone, pacing, and hesitation, not just your words.</p>
                    </div>
                    <div className="bg-[#D9D9FF]/20 p-10 rounded-[2.5rem] border border-transparent hover:border-[#D9D9FF] transition-all group">
                        <div className="size-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-4xl text-indigo-500">bolt</span>
                        </div>
                        <h3 className="text-3xl font-bold mb-4">Instant Feedback</h3>
                        <p className="text-text-muted text-lg leading-relaxed mb-6">Get a detailed scorecard immediately after your session. Identify weak points in real-time.</p>
                    </div>
                    <div className="bg-[#FFE5CC]/20 p-10 rounded-[2.5rem] border border-transparent hover:border-[#FFE5CC] transition-all group">
                        <div className="size-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-4xl text-orange-500">work_history</span>
                        </div>
                        <h3 className="text-3xl font-bold mb-4">Role Specific</h3>
                        <p className="text-text-muted text-lg leading-relaxed mb-6">Curated scenarios for PMs, SWEs, Designers, and Marketers. No generic "tell me about yourself" loops.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Stats;
