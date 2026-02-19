import React from 'react';
import Reveal from './Reveal';

const steps = [
    {
        num: '01',
        title: 'Train Your Agent',
        description: 'Provide your URL or docs. Our engine builds a semantic brain for your business in seconds.'
    },
    {
        num: '02',
        title: 'Brand Integration',
        description: 'Sync your voice, colors, and instructions. Match your agent to your brand perfectly.'
    },
    {
        num: '03',
        title: 'Launch Automation',
        description: 'Deploy with one line of code. Stop missing leads and start automating your revenue.'
    }
];

const Steps = () => {
    return (
        <section className="py-32 bg-white relative overflow-hidden">
            <div className="container relative z-10">
                <Reveal animation="fade-up" className="text-center mb-24">
                    <h2 className="text-5xl md:text-6xl font-black text-zinc-900 tracking-tighter mb-6">
                        Live in under <span className="text-brand-600">3 minutes.</span>
                    </h2>
                    <p className="text-xl text-zinc-500 max-w-2xl mx-auto">
                        Complex engineering, simplified. Three steps to a fully automated sales pipeline.
                    </p>
                </Reveal>

                <div className="grid lg:grid-cols-3 gap-16">
                    {steps.map((step, index) => (
                        <Reveal key={index} delay={index * 200} className="relative group">
                            {/* Visual Step Number */}
                            <div className="flex items-center gap-6 mb-8">
                                <span className="text-7xl font-black text-zinc-100 group-hover:text-brand-50 transition-colors duration-500">
                                    {step.num}
                                </span>
                                <div className="h-px bg-zinc-100 flex-grow group-hover:bg-brand-100 transition-colors duration-500"></div>
                            </div>

                            <h3 className="text-3xl font-bold text-zinc-900 mb-6 tracking-tight">
                                {step.title}
                            </h3>
                            <p className="text-xl text-zinc-500 leading-relaxed group-hover:text-zinc-600 transition-colors">
                                {step.description}
                            </p>

                            {/* Decorative progress line for desktop */}
                            {index < 2 && (
                                <div className="hidden lg:block absolute top-12 -right-8 w-16 h-px bg-zinc-100"></div>
                            )}
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Steps;
