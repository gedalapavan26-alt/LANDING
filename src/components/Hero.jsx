import React from 'react';
import Reveal from './Reveal';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-24 overflow-hidden mesh-gradient">
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>

            <div className="container relative z-10">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div className="flex flex-col items-start">
                        <Reveal animation="fade-right">
                            <div className="badge mb-8 group cursor-default">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
                                </span>
                                New: GPT-4o Powered Agents
                                <svg className="w-4 h-4 text-brand-400 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </Reveal>

                        <Reveal animation="fade-right" delay={200}>
                            <h1 className="text-6xl md:text-7xl font-extrabold text-zinc-900 leading-[1.05] mb-8">
                                Turn your website into a <br />
                                <span className="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">
                                    24/7 Sales Engine
                                </span>
                            </h1>
                        </Reveal>

                        <Reveal animation="fade-right" delay={400}>
                            <p className="text-xl text-zinc-600 max-w-xl leading-relaxed mb-10">
                                Deploy intelligent agents that qualify leads, handle objections, and book meetings. No cold calls, no manual data entry—just automated growth.
                            </p>
                        </Reveal>

                        <Reveal animation="fade-right" delay={600} className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto mb-16">
                            <button className="btn-primary group">
                                <span>Get Started for Free</span>
                                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </button>
                            <button className="btn-secondary">
                                View Enterprise Demo
                            </button>
                        </Reveal>

                        {/* Trust Signals */}
                        <Reveal animation="fade-up" delay={800} className="w-full">
                            <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-6">Trusted by fast growing companies</p>
                            <div className="flex flex-wrap items-center gap-x-10 gap-y-6 grayscale opacity-60">
                                <span className="text-xl font-black text-zinc-600">STRIPE</span>
                                <span className="text-xl font-black text-zinc-600">VERCEL</span>
                                <span className="text-xl font-black text-zinc-600">AIRBNB</span>
                                <span className="text-xl font-black text-zinc-600">LINEAR</span>
                            </div>
                        </Reveal>
                    </div>

                    <Reveal animation="scale-up" delay={400} className="relative lg:block hidden">
                        <div className="relative z-10 p-4 bg-zinc-900/5 rounded-[2.5rem] backdrop-blur-2xl border border-white/20 shadow-2xl">
                            {/* Dashboard Mockup */}
                            <div className="bg-white rounded-[2rem] overflow-hidden shadow-inner border border-zinc-100">
                                <div className="h-10 bg-zinc-50 border-b border-zinc-100 flex items-center px-6 gap-2">
                                    <div className="w-2 h-2 rounded-full bg-rose-400"></div>
                                    <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                                    <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                                    <div className="ml-4 h-4 w-32 bg-zinc-200/50 rounded-full"></div>
                                </div>
                                <div className="p-8">
                                    <div className="flex items-center justify-between mb-10">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-brand-100 flex items-center justify-center">
                                                <svg className="w-6 h-6 text-brand-600" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
                                                    <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="h-4 w-24 bg-zinc-900 rounded-full mb-2"></div>
                                                <div className="h-2 w-16 bg-zinc-400 rounded-full"></div>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <div className="h-8 w-16 bg-brand-50 rounded-lg"></div>
                                            <div className="h-8 w-8 bg-zinc-50 rounded-lg"></div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mb-8">
                                        <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100/50">
                                            <div className="h-2 w-12 bg-zinc-300 rounded-full mb-3"></div>
                                            <div className="h-6 w-20 bg-zinc-900 rounded-lg"></div>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100/50">
                                            <div className="h-2 w-12 bg-zinc-300 rounded-full mb-3"></div>
                                            <div className="h-6 w-20 bg-brand-600 rounded-lg"></div>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="h-2 w-full bg-zinc-100 rounded-full"></div>
                                        <div className="h-2 w-full bg-zinc-100 rounded-full"></div>
                                        <div className="h-2 w-2/3 bg-zinc-100 rounded-full"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Stats */}
                            <div className="absolute -right-8 top-12 bg-zinc-900 text-white p-5 rounded-3xl shadow-2xl animate-float">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                                        <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider mb-0.5">Efficiency</div>
                                        <div className="text-xl font-bold">+94.6%</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Decorative Blur Blobs */}
                        <div className="absolute -top-10 -right-20 w-80 h-80 bg-brand-400/20 rounded-full blur-[100px] animate-blob"></div>
                        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] animate-blob" style={{ animationDelay: '2s' }}></div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};

export default Hero;
