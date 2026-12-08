import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import Magnetic from './common/Magnetic';

interface NavbarProps {
    language: string;
    setLanguage: (lang: 'ru' | 'en' | 'kz') => void;
    data?: any;
}

const Navbar: React.FC<NavbarProps> = ({ language, setLanguage, data }) => {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <div className="fixed inset-x-0 top-2 z-50 flex justify-center px-2 pointer-events-none sm:px-4 md:top-6">
            <motion.header
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className={`pointer-events-auto flex w-full max-w-5xl items-center justify-between gap-1.5 rounded-full border px-2 py-1.5 sm:px-4 md:gap-4 md:py-4 ${scrolled
                    ? 'border-white/50 bg-white/95 shadow-[0_8px_32px_rgba(0,0,0,0.08)] backdrop-blur-2xl md:bg-white/80 md:px-8'
                    : 'border-white/50 bg-white/95 shadow-sm md:border-transparent md:bg-transparent md:px-2 md:shadow-none'
                    }`}
            >
                {/* Logo */}
                <div className="flex items-center gap-3 shrink-0">
                    <img
                        src="/logo.png"
                        alt="ReActive International"
                        className="h-9 w-auto object-contain drop-shadow-sm sm:h-12 md:h-[4.5rem]"
                    />
                </div>

                <div className="flex min-w-0 items-center gap-1.5 sm:gap-4">
                    {/* Language Switcher */}
                    <div className="flex shrink-0 items-center rounded-full border border-slate-200 bg-slate-100/50 p-0.5 text-[10px] md:p-1 md:text-xs">
                        {(['ru', 'en', 'kz'] as const).map((option) => (
                            <button
                                key={option}
                                type="button"
                                aria-pressed={language === option}
                                onClick={() => setLanguage(option)}
                                className={`min-h-11 min-w-8 rounded-full px-1 font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#007f94] md:min-h-0 md:px-3 md:py-1.5 ${language === option ? 'bg-[#007f94] text-white shadow-sm' : 'text-slate-600 hover:bg-white/50'}`}
                            >
                                {option.toUpperCase()}
                            </button>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <div className="min-w-0">
                        <Magnetic>
                            <a
                                href="#contact"
                                className="flex min-h-11 items-center justify-center rounded-full bg-[#007f94] px-2.5 py-1 text-center text-xs font-semibold leading-tight text-white shadow-[0_8px_25px_rgba(0,127,148,0.2)] transition-colors hover:bg-[#006e80] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007f94] sm:px-6 md:px-8 md:py-3 md:text-base"
                            >
                                <span className="relative z-10">
                                    {data?.navbar?.cta || (language === 'ru' ? 'Записаться' : 'Book Now')}
                                </span>
                            </a>
                        </Magnetic>
                    </div>
                </div>
            </motion.header>
        </div>
    );
};

export default Navbar;
