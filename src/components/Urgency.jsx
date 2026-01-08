import { useState, useEffect } from 'react';

const Urgency = () => {
    const [timeLeft, setTimeLeft] = useState('00:00:00');

    useEffect(() => {
        const targetDate = new Date('January 15, 2026 18:00:00').getTime();

        const timer = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance < 0) {
                clearInterval(timer);
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Using format DD:HH:MM as in design but adjusting to matches the design's string format
            setTimeLeft(`${days.toString().padStart(2, '0')}:${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`);
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <section className="py-12 px-4 md:px-8 lg:px-12 mb-12" id="urgency">
            <div className="max-w-[1600px] mx-auto bg-primary rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden group shadow-2xl border-4 border-black">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-purple/20 rounded-full -mr-20 -mt-20 blur-[120px] group-hover:bg-accent-purple/30 transition-colors duration-500 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-green/10 rounded-full -ml-10 -mb-10 blur-[100px] group-hover:bg-accent-green/20 transition-colors duration-500"></div>
                <div className="relative z-10 max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 bg-red-500 text-white text-sm font-bold px-4 py-1.5 rounded-full mb-8 animate-bounce shadow-lg shadow-red-500/30">
                        <span className="material-symbols-outlined text-sm">timer</span>
                        Waitlist Closing Soon
                    </div>
                    <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-8 tracking-tighter">Don't miss the launch.</h2>
                    <div className="flex flex-col items-center mb-10">
                        <div className="text-8xl md:text-9xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 leading-none">{timeLeft}</div>
                        <div className="text-gray-500 font-bold tracking-[1em] uppercase mt-2 text-sm">Time Remaining</div>
                    </div>
                    <p className="text-gray-300 text-xl font-medium mb-12 max-w-2xl mx-auto">Join 10,000+ candidates waiting for Mockly. The <span className="text-white border-b border-white">₹999 early bird pricing</span> disappears when the timer hits zero.</p>
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <button className="bg-white text-black px-12 py-5 rounded-full font-bold text-xl flex items-center justify-center gap-3 hover:bg-gray-100 transition-all hover:-translate-y-1 shadow-[0_0_50px_-10px_rgba(255,255,255,0.4)]">
                            Get Early Access
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-8 font-bold uppercase tracking-widest opacity-60">Jan 15 · 6:00 PM IST</p>
                </div>
            </div>
        </section>
    );
};

export default Urgency;
