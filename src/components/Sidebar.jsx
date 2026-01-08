const Sidebar = () => {
    return (
        <aside className="hidden lg:flex fixed top-0 left-0 flex-col items-center py-8 bg-background-sidebar border-r border-transparent z-50 rounded-r-3xl m-4 my-4 h-[calc(100vh-2rem)] w-[100px]">
            <div className="mb-10">
                <div className="size-10 bg-black text-white rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path>
                    </svg>
                </div>
            </div>
            <nav className="flex flex-col gap-6 w-full items-center flex-1">
                <a className="group relative flex items-center justify-center size-12 rounded-2xl bg-black text-white transition-all shadow-lg shadow-black/10" href="#">
                    <span className="material-symbols-outlined">home</span>
                    <span className="absolute left-14 bg-black text-white text-xs font-medium px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">Launch</span>
                </a>
                <a className="group relative flex items-center justify-center size-12 rounded-2xl bg-white text-text-muted hover:text-black hover:bg-white border border-transparent hover:border-border-soft hover:shadow-sm transition-all" href="#why-join">
                    <span className="material-symbols-outlined">stars</span>
                    <span className="absolute left-14 bg-black text-white text-xs font-medium px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">Benefits</span>
                </a>
                <a className="group relative flex items-center justify-center size-12 rounded-2xl bg-white text-text-muted hover:text-black hover:bg-white border border-transparent hover:border-border-soft hover:shadow-sm transition-all" href="#features">
                    <span className="material-symbols-outlined">grid_view</span>
                    <span className="absolute left-14 bg-black text-white text-xs font-medium px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">Features</span>
                </a>
                <a className="group relative flex items-center justify-center size-12 rounded-2xl bg-white text-text-muted hover:text-black hover:bg-white border border-transparent hover:border-border-soft hover:shadow-sm transition-all" href="#pricing">
                    <span className="material-symbols-outlined">lock_open</span>
                    <span className="absolute left-14 bg-black text-white text-xs font-medium px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">Early Access</span>
                </a>
            </nav>
            <div className="mt-auto flex flex-col gap-4 items-center">
                <button className="size-10 rounded-full overflow-hidden border-2 border-white shadow-sm hover:scale-105 transition-transform">
                    <img alt="User" className="w-full h-full bg-accent-purple" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQ54m3OPpgQi2B8Y_gpDc7mzFtxw0FvOymFk1aNU-IWye_QxpvgtkrAzG79iA_PspzhiOpQsQwpg6GCsctkpJtlYhqlF1I7NqZCj-mQbl0A8zYsSzYbRPtAvC-7fDRfUq7uUmxiltjSnvTZzW7C3YNZ-W74fWepsxDuzHqCzLMmWa96S3faDK2oEDI6sOlMCwuLMM-Zh15PaES_Uzc6s77ICPnEUcJncnwhac_5IQ1394Dpa9wLaikEI0h2cMHWg0F6Ew4ave-gCJH" />
                </button>
            </div>
        </aside>
    )
}

export default Sidebar
