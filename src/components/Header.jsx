const Header = () => {
    return (
        <header className="lg:hidden sticky top-0 z-50 w-full border-b border-border-soft bg-background-main/90 backdrop-blur-md mb-4">
            <div className="px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="size-8 bg-black text-white rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path>
                        </svg>
                    </div>
                    <span className="font-bold text-lg">Mockly</span>
                </div>
                <button className="bg-black text-white text-xs font-bold px-4 py-2 rounded-full">
                    Join Waitlist
                </button>
            </div>
        </header>
    )
}

export default Header
