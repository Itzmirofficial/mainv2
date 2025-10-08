import React, { useRef } from 'react';
import { Server, BrainCircuit, ShieldCheck, BarChart3, ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';

// --- Feature Data ---
const features = [
  {
    icon: <Server size={32} />,
    title: 'FinTech Solutions',
    description: 'Secure payment processing, compliance tools, and banking infrastructure to power modern financial services.',
  },
  {
    icon: <BrainCircuit size={32} />,
    title: 'Healthcare Tech',
    description: 'Streamlined patient management, EMR integration, and healthcare analytics for better care delivery.',
  },
  {
    icon: <ShieldCheck size={32} />,
    title: 'SaaS Development',
    description: 'End-to-end development of scalable, secure, and user-friendly software-as-a-service applications.',
  },
  {
    icon: <BarChart3 size={32} />,
    title: 'IT Consulting',
    description: 'Strategic technology consulting, cloud migration, and digital transformation services for businesses.',
  },
];

// --- The Main Overview Section Component ---
const OverviewSection = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });

  const today = new Date().toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <section className="bg-slate-50 font-sans">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-black sm:text-5xl">
            Comprehensive Technology Solutions
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600 max-w-2xl mx-auto">
            SFON Technologies provides industry-leading services across multiple domains to drive innovation and efficiency.
          </p>
      </div>

      <div ref={targetRef} className="relative h-[300vh]">
        <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden" style={{ perspective: '1000px' }}>
          
          {/* CORRECTED: Responsive container for the cards */}
          <div className="relative w-[90%] h-[28rem] sm:h-[30rem] lg:h-[32rem] max-w-lg">
            {features.map((feature, i) => {
              const totalFeatures = features.length;
              const rangeStart = i / totalFeatures;
              const rangeEnd = (i + 1) / totalFeatures;
              
              const scale = useTransform(scrollYProgress, [rangeStart, rangeEnd], [1 - (i * 0.05), 0.8]);
              const opacity = useTransform(scrollYProgress, [rangeEnd - 0.05, rangeEnd], [1, 0]);
              const rotateX = useTransform(scrollYProgress, [rangeEnd - 0.1, rangeEnd], ['0deg', '10deg']);
              const y = useTransform(scrollYProgress, [rangeStart, rangeEnd], [`${i * 12}px`, '-5%']);

              return (
                <motion.div
                  key={feature.title}
                  // CORRECTED: Responsive padding and sizing inherited via h-full/w-full
                  className="absolute inset-0 h-full w-full rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl flex flex-col"
                  style={{
                    scale, opacity, rotateX, y,
                    transformOrigin: 'top center',
                    zIndex: totalFeatures - i,
                  }}
                >
                  <div className="flex justify-between items-start">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                      {feature.icon}
                    </div>
                    <span className="text-sm font-mono text-slate-400">{today}</span>
                  </div>
                  <div className="flex flex-col flex-grow">
                    {/* CORRECTED: Responsive text size */}
                    <h3 className="mb-3 text-xl sm:text-2xl font-semibold text-slate-800">{feature.title}</h3>
                    <p className="text-slate-600 flex-grow text-sm sm:text-base">{feature.description}</p>
                    <Link
                      to={`/services#${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
                      className="group/link mt-4 flex items-center font-medium text-blue-600 transition-colors hover:text-blue-500"
                    >
                      Learn more
                      <ArrowRight size={16} className="ml-1 transition-transform duration-300 group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
            
            <motion.div
                // CORRECTED: Sizing inherited via h-full/w-full
                className="absolute inset-0 h-full w-full rounded-2xl bg-black p-6 sm:p-8 shadow-xl flex flex-col items-center justify-center text-center"
                style={{
                    scale: useTransform(scrollYProgress, [0.9, 1], [0.8, 1]),
                    opacity: useTransform(scrollYProgress, [0.9, 1], [0, 1]),
                    zIndex: 0,
                }}
            >
                {/* CORRECTED: Responsive text size */}
                <h3 className="text-3xl sm:text-4xl font-bold text-white">And Much More...</h3>
                <p className="mt-4 text-slate-300 max-w-xl mx-auto text-sm sm:text-base">Our capabilities extend across the full technology spectrum, tailored to your unique business needs.</p>
                <Link to="/services">
                    <motion.button className="mt-8 rounded-full bg-white px-6 py-3 font-semibold text-black transition-colors hover:bg-slate-200 flex items-center gap-2" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        Explore All Services <ArrowRight size={18} />
                    </motion.button>
                </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OverviewSection;