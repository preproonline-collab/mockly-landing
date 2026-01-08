import { useState, useEffect } from 'react';

const Hero = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: '00',
        hours: '00',
        minutes: '00',
        seconds: '00'
    });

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

            setTimeLeft({
                days: days.toString().padStart(2, '0'),
                hours: hours.toString().padStart(2, '0'),
                minutes: minutes.toString().padStart(2, '0'),
                seconds: seconds.toString().padStart(2, '0')
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative px-4 md:px-8 lg:px-12 py-20 lg:py-32 overflow-hidden rounded-[2.5rem] bg-black text-white mb-8 border border-border-soft/50 group perspective-1000">
            <div className="absolute inset-0 bg-mesh opacity-90 animate-gradient bg-[length:200%_200%]"></div>
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/30 rounded-full blur-[100px] animate-pulse"></div>
            <div className="max-w-[1200px] mx-auto relative z-10 flex flex-col items-center text-center">
                <div className="inline-flex items-center gap-2 px-6 py-2 bg-white/5 border border-white/10 backdrop-blur-md rounded-full w-fit mb-8 shadow-glow transition-transform hover:scale-105">
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                    </span>
                    <span className="text-sm font-bold tracking-wide uppercase text-white/90">Official Launch: Jan 15</span>
                </div>
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold leading-[0.9] tracking-tighter mb-10 drop-shadow-2xl">
                    Mockly<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-white to-blue-300 animate-gradient bg-[length:200%_auto]">Drops In</span>
                </h1>
                <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-14">
                    <div className="flex flex-col items-center group/timer">
                        <div className="text-4xl md:text-6xl font-mono font-bold bg-white/10 border border-white/20 rounded-3xl p-6 md:p-8 min-w-[100px] md:min-w-[130px] backdrop-blur-xl shadow-2xl group-hover/timer:scale-105 transition-transform duration-300">
                            {timeLeft.days}
                        </div>
                        <span className="text-sm text-gray-300 mt-3 font-bold uppercase tracking-widest">Days</span>
                    </div>
                    <div className="text-4xl md:text-6xl font-bold py-6 text-white/20 animate-pulse">:</div>
                    <div className="flex flex-col items-center group/timer">
                        <div className="text-4xl md:text-6xl font-mono font-bold bg-white/10 border border-white/20 rounded-3xl p-6 md:p-8 min-w-[100px] md:min-w-[130px] backdrop-blur-xl shadow-2xl group-hover/timer:scale-105 transition-transform duration-300">
                            {timeLeft.hours}
                        </div>
                        <span className="text-sm text-gray-300 mt-3 font-bold uppercase tracking-widest">Hours</span>
                    </div>
                    <div className="text-4xl md:text-6xl font-bold py-6 text-white/20 animate-pulse">:</div>
                    <div className="flex flex-col items-center group/timer">
                        <div className="text-4xl md:text-6xl font-mono font-bold bg-white/10 border border-white/20 rounded-3xl p-6 md:p-8 min-w-[100px] md:min-w-[130px] backdrop-blur-xl shadow-2xl group-hover/timer:scale-105 transition-transform duration-300">
                            {timeLeft.minutes}
                        </div>
                        <span className="text-sm text-gray-300 mt-3 font-bold uppercase tracking-widest">Mins</span>
                    </div>
                </div>
                <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
                    Secure your spot for the next generation of AI interview preparation. Prices increase after launch.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 w-full justify-center items-center">
                    <button className="group relative overflow-hidden bg-white text-black px-10 py-5 rounded-full font-extrabold text-xl flex items-center justify-center gap-3 hover:shadow-[0_0_40px_-5px_rgba(255,255,255,0.5)] transition-all transform hover:-translate-y-1 w-full sm:w-auto">
                        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-shimmer"></span>
                        <span className="relative flex items-center gap-2">
                            Join Waitlist Now
                            <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
                        </span>
                    </button>
                    <button className="bg-white/5 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-full font-bold text-xl flex items-center justify-center gap-2 hover:bg-white/10 hover:border-white/40 transition-all w-full sm:w-auto">
                        <span className="material-symbols-outlined">play_circle</span>
                        View Demo
                    </button>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-400 font-medium mt-10 bg-white/5 px-6 py-3 rounded-full backdrop-blur-sm border border-white/5">
                    <div className="flex -space-x-3">
                        <img alt="User" className="size-8 rounded-full border-2 border-black bg-gray-800" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2V0TNhIfPqbByOHDBJ6gBSlYyM3iB7bbUjq-S2_tvUP1hoPFZoZhO2FFBSHrJ-mfvi7-1ZPPM-PVoDpeZ3_bd8eFNkDrKkRs2iUZujmHkDabHAq3Tq57NqFYHhZwXd6WNQBYJIHjnhkW31fvEwEh-2zfZHZDR07XhI721J2AT2N5CM0DOVyJ-cAYjXexdY67cvzPeQ7k_kgrDLQOCmINWJ8t_Cs98tEEjywZJTbCoEFOFPI3rOcjvi2xOWASMXFPVX5w9pGBNTnAE" />
                        <img alt="User" className="size-8 rounded-full border-2 border-black bg-gray-800" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCii0QAdZW38YTV6_aFcGt463ZVRvIQ8xGkaY_QxzfLxYkXZ2OsPjlcebMzwuCfvPpCZtzeLmlIFuplNziD2MH_Gt06VmWFjIycNdJoFy1yw80Tssc3eh2mt5misr7RNn-xgO2XZlY2GcrJoWUkxgdHd5zaFf6Ltm9VedGXOy76CM2S9jlG9pg5zXDzmH0-o1Df3NdN7QT268Ckx-Ip9GX7WOKtmbUhOPgRtArIIuU365OhHy1xzURKzdrav998Qa6_hop0vOFcWaeH" />
                        <img alt="User" className="size-8 rounded-full border-2 border-black bg-gray-800" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnTgvxy1Gph1WjF8ovLh3i9Of5TDVDil6mU8RmupXKj34GyE2Uk8we4EMLXL-NulB2l6nVEIdsK7Vr_OXsa8cZLu1NF-OXAwrfROIdek5YtpIAVnuJ9zchPtGncEl1t3WFwbvMTVP9B9DHaIKK7_Ep9Zr048XK5havrKtFUjwBfDIVpbA-2C3rKH-ci9hIzLA49V7hxIbUlnnNk_yoXdHnURbZdSCziwjPFkZjBiE_hRzrCyc8-PN5fG7MUol95NS7fB1HwVEsOcGK" />
                    </div>
                    <span>Joined by 2,400+ ambitious candidates</span>
                </div>
            </div>
        </section>
    );
};

export default Hero;
