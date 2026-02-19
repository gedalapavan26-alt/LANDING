import React from 'react';
import Reveal from './Reveal';

const features = [
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        ),
        title: 'Lead Intelligence',
        description: 'Our agents don’t just ask for emails—they qualify leads based on your specific criteria using deep reasoning.',
        tag: 'Conversion'
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
        ),
        title: 'Smart Handoff',
        description: 'Automatic escalation to live human agents for high-value accounts or complex inquiries, synced with Slack/Discord.',
        tag: 'CRM'
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 11-4 0V5" />
            </svg>
        ),
        title: 'Real-time ROI',
        description: 'See the exact impact on your pipeline. Track conversions and ROI from every interaction in your custom dashboard.',
        tag: 'Analytics'
    }
];

const Features = () => {
    return (
        <section className="py-32 bg-white relative overflow-hidden">
            <div className="container relative z-10">
                <div className="max-w-3xl mb-24">
                    <Reveal animation="fade-right">
                        <span className="text-brand-600 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Proven Performance</span>
                        <h2 className="text-5xl md:text-6xl font-extrabold text-zinc-900 mb-8">
                            Engineered for high performance teams.
                        </h2>
                        <p className="text-xl text-zinc-600 leading-relaxed">
                            Stop wasting traffic on static forms. Give your visitors an interactive experience that converts 3x better than traditional chatbots.
                        </p>
                    </Reveal>
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                    {features.map((feature, index) => (
                        <Reveal key={index} delay={index * 150} animation="fade-up" className="flex">
                            <div className="group p-8 rounded-[2.5rem] bg-zinc-50 border border-zinc-200/50 hover:bg-white hover:border-brand-200 hover:shadow-[0_24px_48px_-15px_rgba(45,83,254,0.1)] transition-all duration-500 w-full relative overflow-hidden">
                                {/* Decorative background element */}
                                <div className="absolute top-0 right-0 p-12 bg-brand-50 rounded-full -translate-y-12 translate-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                <div className="text-brand-600 mb-8 p-4 bg-white rounded-2xl w-fit shadow-sm group-hover:bg-brand-600 group-hover:text-white transition-colors duration-500">
                                    {feature.icon}
                                </div>
                                <span className="inline-block px-3 py-1 rounded-full bg-zinc-200/50 text-zinc-500 text-[10px] font-bold uppercase tracking-wider mb-6 group-hover:bg-brand-100 group-hover:text-brand-700 transition-colors duration-500">
                                    {feature.tag}
                                </span>
                                <h3 className="text-2xl font-bold text-zinc-900 mb-4 group-hover:text-zinc-900 transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-zinc-500 group-hover:text-zinc-600 leading-relaxed transition-colors">
                                    {feature.description}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
