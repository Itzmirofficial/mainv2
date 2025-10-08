import React, { useRef } from 'react';
import { Rocket, Check, ShieldCheck, Clock, Globe, Zap } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Section from '../ui/Section'; // Assuming you have this component

const reasons = [
  { id: 1, icon: <ShieldCheck size={32} />, title: 'Enterprise Security', description: 'Bank-grade security protocols to protect sensitive data.' },
  { id: 2, icon: <Rocket size={24} />, title: 'Innovative Solutions', description: 'Cutting-edge technology and a forward-thinking approach.' },
  { id: 3, icon: <Clock size={24} />, title: 'Rapid Deployment', description: 'Agile methodologies ensuring fast and efficient delivery.' },
  { id: 4, icon: <Check size={24}/>, title: 'Dedicated Support', description: '24/7 technical assistance and continuous improvement.' },
  { id: 5, icon: <Zap size={24} />, title: 'Scalable Architecture', description: 'Future-proof solutions designed to grow with your business.' },
  { id: 6, icon: <Globe size={24} />, title: 'Global Expertise', description: 'An international team with deep domain knowledge.' },
];

// This layout is for the DESKTOP animation
const cardLayout = {
    1: { top: '0%', left: '0%', width: '49%', height: '65%' },
    2: { top: '0%', left: '51%', width: '23.5%', height: '31%' },
    3: { top: '0%', left: '76.5%', width: '23.5%', height: '31%' },
    4: { top: '34%', left: '51%', width: '23.5%', height: '31%' },
    5: { top: '68%', left: '0%', width: '23.5%', height: '32%' },
    6: { top: '68%', left: '25.5%', width: '23.5%', height: '32%' },
};

const AnimatedCard = ({ reason, scrollYProgress }) => {
    const { id, icon, title, description } = reason;
    const finalLayout = cardLayout[id];
    const top = useTransform(scrollYProgress, [0.1, 0.5], ['40%', finalLayout.top]);
    const left = useTransform(scrollYProgress, [0.1, 0.5], ['40%', finalLayout.left]);
    const width = useTransform(scrollYProgress, [0.1, 0.5], ['20%', finalLayout.width]);
    const height = useTransform(scrollYProgress, [0.1, 0.5], ['20%', finalLayout.height]);
    const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
    const contentOpacity = useTransform(scrollYProgress, [0.4, 0.5], [0, 1]);

    return (
        <motion.div
            className="absolute rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            style={{ top, left, width, height, opacity }}
        >
            <motion.div style={{ opacity: contentOpacity }} className="flex h-full flex-col">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-blue-600">
                    {icon}
                </div>
                <h3 className="mb-2 text-xl font-semibold text-black">{title}</h3>
                <p className="text-slate-600 text-sm">{description}</p>
            </motion.div>
        </motion.div>
    );
};

const WhyChooseUsSection = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ['start end', 'end start']
    });

    return (
        <Section
            title="Why Choose SFON Technologies"
            subtitle="We combine deep industry expertise with cutting-edge technology to deliver exceptional results."
        >
            {/* --- Desktop Layout: Expanding Grid Animation --- */}
            <div ref={targetRef} className="relative hidden h-[200vh] lg:block">
                <div className="sticky top-1/4 h-screen">
                    <div className="relative mx-auto w-full max-w-6xl h-[36rem]">
                        {reasons.map((reason) => (
                            <AnimatedCard key={reason.id} reason={reason} scrollYProgress={scrollYProgress} />
                        ))}
                    </div>
                </div>
            </div>

            {/* --- Mobile & Tablet Layout: Simple Vertical Grid --- */}
            <div className="block lg:hidden">
                <motion.div 
                    className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ staggerChildren: 0.1 }}
                >
                    {reasons.map((reason) => (
                        <motion.div
                            key={reason.id}
                            className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-lg ${reason.id === 1 ? 'sm:col-span-2' : ''}`}
                            variants={{
                                hidden: { opacity: 0, y: 30 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
                            }}
                        >
                            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-blue-600">
                                {reason.icon}
                            </div>
                            <h3 className="mb-2 text-xl font-semibold text-black">{reason.title}</h3>
                            <p className="text-slate-600">{reason.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </Section>
    );
};

export default WhyChooseUsSection;