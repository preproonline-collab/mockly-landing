const SecurityInfo = () => {
    return (
        <section className="py-8 px-4 md:px-8 lg:px-12 my-8">
            <div className="max-w-[1200px] mx-auto bg-gray-50 border border-border-soft rounded-3xl p-8 flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left shadow-sm">
                <div className="size-16 bg-green-100 text-green-700 rounded-2xl flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-3xl">shield_lock</span>
                </div>
                <div>
                    <h3 className="font-bold text-xl mb-1">Secure Server-Side Architecture</h3>
                    <p className="text-base text-text-muted">We take privacy seriously. End-to-end encryption ensures your interview data never leaves our secure environment.</p>
                </div>
            </div>
        </section>
    );
};

export default SecurityInfo;
