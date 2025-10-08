import React, { useRef, Suspense } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';

// --- Sub-components ---

const AnimatedText = ({ text, className, el: Wrapper = 'p' }) => {
    const container = { 
        hidden: { opacity: 0 }, 
        visible: (i = 1) => ({ 
            opacity: 1, 
            transition: { 
                staggerChildren: 0.04, 
                delayChildren: 0.5 * i 
            }
        })
    };
    
    const child = { 
        visible: { 
            opacity: 1, 
            y: 0, 
            transition: { 
                type: 'spring', 
                damping: 12, 
                stiffness: 100 
            }
        }, 
        hidden: { 
            opacity: 0, 
            y: 20, 
            transition: { 
                type: 'spring', 
                damping: 12, 
                stiffness: 100 
            }
        }
    };
    
    return (
        <Wrapper className={className}>
            {text.split(' ').map((word, index) => (
                <motion.span 
                    key={index} 
                    className="inline-block" 
                    style={{ marginRight: '0.25em' }} 
                    variants={container} 
                    initial="hidden" 
                    animate="visible"
                >
                    <motion.span variants={child}>{word}</motion.span>
                </motion.span>
            ))}
        </Wrapper>
    );
};

// --- 3D Globe Component ---
const StarGlobe = () => {
    const ref = useRef();
    // More points for a denser globe
    const [sphere] = React.useState(() => random.inSphere(new Float32Array(10000), { radius: 1.4 }));

    useFrame((state, delta) => {
        // Slower, more elegant rotation
        ref.current.rotation.x -= delta / 20;
        ref.current.rotation.y -= delta / 30;

        // Mouse follow effect
        ref.current.rotation.y += state.mouse.x * 0.1;
        ref.current.rotation.x -= state.mouse.y * 0.1;
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled>
                <PointMaterial
                    transparent
                    color="#1e293b" // Dark slate color for light theme
                    size={0.004}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
};

const GlobeCanvas = () => (
    <Canvas camera={{ position: [0, 0, 1.8] }}>
        <Suspense fallback={null}>
            <StarGlobe />
        </Suspense>
    </Canvas>
);

const HeroSection = () => {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-50 px-4 pt-20 md:pt-0">
      
      {/* --- Animated Aurora Background --- */}
      <div className="absolute inset-0 z-0">
        <motion.div 
            className="absolute top-[5%] left-[5%] w-64 h-64 md:w-96 md:h-96 bg-blue-300/40 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], y: [0, 20, 0]}}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div 
            className="absolute bottom-[10%] right-[10%] w-64 h-64 md:w-96 md:h-96 bg-purple-300/40 rounded-full blur-3xl"
            animate={{ scale: [1, 1.1, 1], x: [0, -20, 0]}}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      {/* --- Interactive 3D Globe Scene --- */}
      <div className="absolute inset-0 z-10">
        <GlobeCanvas />
      </div>

      <div className="relative z-20 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        >
          <span className="inline-block rounded-full border border-slate-300/50 bg-white/50 px-3 py-1.5 text-xs font-medium text-slate-700 backdrop-blur-sm sm:px-4 sm:py-2 sm:text-sm">
            Future-Driven Technology Solutions
          </span>
        </motion.div>
        
        <div className="mt-6 md:mt-8">
            <AnimatedText 
                el="h1"
                text="Architecting Digital Futures"
                className="text-4xl font-bold tracking-tighter text-black sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
            />
        </div>
        
        <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8, ease: 'easeOut' }}
            className="mx-auto mt-4 max-w-3xl px-2 text-base leading-relaxed text-slate-600 sm:mt-6 md:mt-8 md:text-lg lg:text-xl"
        >
            Specialized solutions for FinTech, Healthcare, and SaaS that drive growth and efficiency in the digital age.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8, ease: 'easeOut' }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4 md:mt-12"
        >
          <Link to="/contact">
            <motion.button 
                className="w-full rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 sm:w-auto sm:text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
              Contact Us
            </motion.button>
          </Link>
          <Link to="/services">
            <motion.button 
                className="flex w-full items-center justify-center gap-2 rounded-full border border-slate-300/50 bg-white/50 px-6 py-3 text-sm font-semibold text-black backdrop-blur-sm transition-colors hover:bg-white/80 sm:w-auto sm:text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
              Explore Services <ArrowRight size={18} />
            </motion.button>
          </Link>
        </motion.div>
      </div>
      
      
    </section>
  );
};

export default HeroSection;