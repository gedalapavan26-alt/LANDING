import React, { useState, useEffect } from 'react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 inset-x-0 z-[100] transition-all duration-500 ${isScrolled
                ? 'py-4 bg-white/80 backdrop-blur-xl border-b border-zinc-200/50 shadow-sm'
                : 'py-6 bg-transparent'
            }`}>
            <div className="container flex items-center justify-between">
                <div className="flex items-center gap-10">
                    <a href="/" className="flex items-center gap-2.5 group">
                        <div className="bg-brand-600 p-2 rounded-xl shadow-lg shadow-brand-500/20 group-hover:scale-110 transition-transform">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <span className="font-display font-bold text-xl tracking-tight text-zinc-900">AI Sales Agent</span>
                    </a>

                    <div className="hidden lg:flex items-center gap-8">
                        <a href="#" className="text-sm font-semibold text-zinc-500 hover:text-brand-600 transition-colors">Product</a>
                        <a href="#" className="text-sm font-semibold text-zinc-500 hover:text-brand-600 transition-colors">Integrations</a>
                        <a href="#" className="text-sm font-semibold text-zinc-500 hover:text-brand-600 transition-colors">Pricing</a>
                        <a href="#" className="text-sm font-semibold text-zinc-500 hover:text-brand-600 transition-colors">Docs</a>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <a href="#" className="hidden sm:block text-sm font-bold text-zinc-900 hover:text-brand-600 transition-colors">Login</a>
                    <button className="px-6 py-2.5 bg-zinc-900 text-white text-sm font-bold rounded-xl hover:bg-zinc-800 transition-all active:scale-95 shadow-lg shadow-zinc-950/10">
                        Get Started
                    </button>

                    {/* Mobile Menu Toggle */}
                    <button className="lg:hidden p-2 text-zinc-500">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                        </svg>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
