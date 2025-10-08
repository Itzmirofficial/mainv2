import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useSpring, useTransform } from 'framer-motion';

// --- Interactive Distortion Text Component ---
const DistortionText = ({ text, ...props }) => {
    const textRef = useRef(null);
    const mouse = {
        x: useSpring(0.5, { stiffness: 150, damping: 25, mass: 0.1 }),
        y: useSpring(0.5, { stiffness: 150, damping: 25, mass: 0.1 }),
    };

    const handleMouseMove = e => {
        if (!textRef.current) return;
        const { clientX, clientY } = e;
        const { left, top, width, height } = textRef.current.getBoundingClientRect();
        mouse.x.set((clientX - left) / width);
        mouse.y.set((clientY - top) / height);
    };

    const handleMouseLeave = () => {
        mouse.x.set(0.5);
        mouse.y.set(0.5);
    };

    return (
        <motion.h2
            ref={textRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="text-5xl md:text-7xl font-bold text-center text-black"
            {...props}
        >
            {text.split('').map((char, i) => (
                <Character key={i} mouse={mouse} index={i} char={char} />
            ))}
        </motion.h2>
    );
};

const Character = ({ mouse, index, char }) => {
    const charRef = useRef(null);
    
    const distance = useTransform([mouse.x, mouse.y], ([x, y]) => {
        if (!charRef.current) return 0;
        const { left, top, width, height } = charRef.current.getBoundingClientRect();
        const centerX = left + width / 2;
        const centerY = top + height / 2;
        const mouseX = x * window.innerWidth;
        const mouseY = y * window.innerHeight;
        const d = Math.sqrt(Math.pow(mouseX - centerX, 2) + Math.pow(mouseY - centerY, 2));
        return d;
    });

    const y = useTransform(distance, [0, 200], [-25, 0]);
    const springY = useSpring(y, { stiffness: 100, damping: 12 });

    return (
        <span ref={charRef} className="inline-block relative">
            <motion.span style={{ y: springY }}>
                {char === ' ' ? '\u00A0' : char}
            </motion.span>
        </span>
    );
};


const CtaSection = () => {
  return (
    <section className="bg-white border-t border-slate-200 py-24 sm:py-32">
      <div className="container mx-auto px-4 flex flex-col items-center">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
        >
            <Link to="/contact">
                <DistortionText text="Let's Build The Future." />
            </Link>
        </motion.div>

        <motion.p 
            className="mt-8 max-w-2xl text-center text-lg text-slate-600"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        >
            Have a project in mind? We’d love to hear from you.
        </motion.p>
        
        {/* --- NEW Contact Button Added Here --- */}
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
            className="mt-12"
        >
            <Link to="/contact">
                <motion.button 
                    className="rounded-full bg-black px-8 py-4 font-semibold text-white transition-colors hover:bg-slate-800 flex items-center gap-2 text-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    Contact Us <ArrowRight size={18} />
                </motion.button>
            </Link>
        </motion.div>
        
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
             className="mt-8"
        >
            <Link to="/services" className="group flex items-center gap-2 font-semibold text-slate-500 transition-colors hover:text-black">
                <span>Or explore our services</span>
                <ArrowRight className="transition-transform group-hover:translate-x-1" size={18} />
            </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaSection;