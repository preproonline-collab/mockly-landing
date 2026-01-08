const FAQ = () => {
    return (
        <section className="py-20 px-4 md:px-8 lg:px-12">
            <div className="max-w-[800px] mx-auto">
                <h2 className="text-3xl font-bold text-text-main mb-10 text-center">Common Questions</h2>
                <div className="space-y-5">
                    <details className="group bg-white rounded-2xl p-6 border border-border-soft cursor-pointer hover:border-gray-300 transition-colors">
                        <summary className="flex justify-between items-center font-bold text-lg list-none text-text-main">
                            <span>When will I get access?</span>
                            <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 bg-gray-100 rounded-full p-1">expand_more</span>
                        </summary>
                        <p className="text-text-muted mt-4 text-base leading-relaxed pl-1">We are opening access in waves starting January 15th at 6:00 PM IST. Waitlist members get priority entry before the general public.</p>
                    </details>
                    <details className="group bg-white rounded-2xl p-6 border border-border-soft cursor-pointer hover:border-gray-300 transition-colors">
                        <summary className="flex justify-between items-center font-bold text-lg list-none text-text-main">
                            <span>Do I have to pay now to join the waitlist?</span>
                            <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 bg-gray-100 rounded-full p-1">expand_more</span>
                        </summary>
                        <p className="text-text-muted mt-4 text-base leading-relaxed pl-1">No. Joining the waitlist is free. You will receive a unique code to claim the ₹999 pricing on launch day.</p>
                    </details>
                    <details className="group bg-white rounded-2xl p-6 border border-border-soft cursor-pointer hover:border-gray-300 transition-colors">
                        <summary className="flex justify-between items-center font-bold text-lg list-none text-text-main">
                            <span>Is the Role Pass a subscription?</span>
                            <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 bg-gray-100 rounded-full p-1">expand_more</span>
                        </summary>
                        <p className="text-text-muted mt-4 text-base leading-relaxed pl-1">The Early Access Role Pass is a one-time payment for lifetime access to that specific role track (e.g., Product Manager track). No monthly fees.</p>
                    </details>
                    <details className="group bg-white rounded-2xl p-6 border border-border-soft cursor-pointer hover:border-gray-300 transition-colors">
                        <summary className="flex justify-between items-center font-bold text-lg list-none text-text-main">
                            <span>Is my voice data secure?</span>
                            <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 bg-gray-100 rounded-full p-1">expand_more</span>
                        </summary>
                        <p className="text-text-muted mt-4 text-base leading-relaxed pl-1">Yes. We use enterprise-grade encryption for all data transmission and storage. Your voice recordings are processed on secure servers and are not used to train public models without your consent.</p>
                    </details>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
