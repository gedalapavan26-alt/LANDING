import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Reveal = ({ children, className = '', animation = 'fade-up', delay = 0 }) => {
    const [ref, isVisible] = useIntersectionObserver({
        threshold: 0.1,
        triggerOnce: true
    });

    const getAnimationClass = () => {
        if (!isVisible) {
            if (animation === 'fade-up') return 'opacity-0 translate-y-10';
            if (animation === 'fade-left') return 'opacity-0 -translate-x-10';
            if (animation === 'fade-right') return 'opacity-0 translate-x-10';
            if (animation === 'scale-up') return 'opacity-0 scale-95';
            return 'opacity-0';
        }
        return 'opacity-100 translate-y-0 translate-x-0 scale-100';
    };

    return (
        <div
            ref={ref}
            className={`transition-all duration-1000 ease-out ${getAnimationClass()} ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};

export default Reveal;
