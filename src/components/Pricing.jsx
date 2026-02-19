import React from 'react';
import Reveal from './Reveal';

const Pricing = () => {
    return (
        <section className="py-32 bg-[#fafafa]">
            <div className="container relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-20">
                    <Reveal animation="fade-up">
                        <span className="text-brand-600 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Scalable Pricing</span>
                        <h2 className="text-5xl md:text-6xl font-black text-zinc-900 mb-6 tracking-tighter">
                            Simple, Value-Driven.
                        </h2>
                        <p className="text-xl text-zinc-600">
                            No hidden fees. Choose a plan that fuels your business growth.
                        </p>
                    </Reveal>
                </div>

                <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
                    {/* Startup Plan */}
                    <Reveal animation="fade-right" delay={200} className="flex">
                        <div className="group bg-white p-12 rounded-[3.5rem] border border-zinc-200 w-full hover:border-zinc-300 hover:shadow-xl transition-all duration-500 relative flex flex-col">
                            <div className="mb-10">
                                <h3 className="text-2xl font-bold text-zinc-900 mb-4 tracking-tight">Startup</h3>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-6xl font-black text-zinc-900 tracking-tighter">$0</span>
                                    <span className="text-zinc-500 font-medium">/mo</span>
                                </div>
                                <p className="mt-4 text-zinc-500 text-sm">Perfect for validating your idea.</p>
                            </div>

                            <div className="space-y-6 mb-12 flex-grow">
                                {[
                                    { text: '1 Intelligent Agent', active: true },
                                    { text: '100 Active Conversations', active: true },
                                    { text: 'Standard Reasoning Model', active: true },
                                    { text: 'Basic Analytics', active: true },
                                    { text: 'Custom Branding', active: false }
                                ].map((feature, i) => (
                                    <div key={i} className={`flex items-center gap-4 ${feature.active ? 'text-zinc-700' : 'text-zinc-300'}`}>
                                        <div className={`p-1 rounded-full ${feature.active ? 'bg-zinc-100' : ''}`}>
                                            <svg className={`w-4 h-4 ${feature.active ? 'text-brand-600' : 'text-zinc-300'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="font-medium">{feature.text}</span>
                                    </div>
                                ))}
                            </div>

                            <button className="btn-secondary w-full py-5 text-lg">
                                Start Your Mission
                            </button>
                        </div>
                    </Reveal>

                    {/* Pro Plan */}
                    <Reveal animation="fade-left" delay={400} className="flex">
                        <div className="relative group bg-zinc-900 p-12 rounded-[3.5rem] w-full shadow-[0_48px_80px_-20px_rgba(0,0,0,0.4)] transition-all duration-500 hover:translate-y-[-4px] flex flex-col">
                            <div className="absolute top-0 right-10 -translate-y-1/2 bg-brand-600 text-white text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-lg">
                                Recommended
                            </div>

                            <div className="mb-10">
                                <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">Enterprise Pro</h3>
                                <div className="flex items-baseline gap-2 text-white">
                                    <span className="text-6xl font-black tracking-tighter">$29</span>
                                    <span className="text-zinc-400 font-medium">/mo</span>
                                </div>
                                <p className="mt-4 text-zinc-400 text-sm">Engineered for teams scaling fast.</p>
                            </div>

                            <div className="space-y-6 mb-12 flex-grow">
                                {[
                                    { text: 'Unlimited Agents', active: true },
                                    { text: '5,000 High-Intent MSGs', active: true },
                                    { text: 'GPT-4o Deep Reasoning', active: true },
                                    { text: 'Full CRM Integrations', active: true },
                                    { text: 'White-label Custom Branding', active: true }
                                ].map((feature, i) => (
                                    <div key={i} className="flex items-center gap-4 text-zinc-200">
                                        <div className="p-1 rounded-full bg-brand-600/20">
                                            <svg className="w-4 h-4 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="font-medium">{feature.text}</span>
                                    </div>
                                ))}
                            </div>

                            <button className="btn-primary w-full py-5 text-lg !bg-brand-600 hover:!bg-brand-500 border-none">
                                Unlock Growth Now
                            </button>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
