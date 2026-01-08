const Footer = () => {
    return (
        <footer className="py-12 px-4 md:px-8 lg:px-12 border-t border-border-soft bg-white">
            <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-3">
                    <div className="size-8 bg-black text-white rounded-lg flex items-center justify-center">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path>
                        </svg>
                    </div>
                    <span className="font-bold text-xl tracking-tight">Mockly</span>
                </div>
                <div className="flex gap-10 text-sm font-bold text-text-muted">
                    <a className="hover:text-black transition-colors" href="#features">Features</a>
                    <a className="hover:text-black transition-colors" href="#pricing">Pricing</a>
                    <a className="hover:text-black transition-colors" href="#">Blog</a>
                    <a className="hover:text-black transition-colors" href="#">Login</a>
                </div>
                <div className="text-sm text-text-muted font-medium">
                    © 2026 Mockly Inc. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
