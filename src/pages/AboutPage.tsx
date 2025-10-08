import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Users, Medal, Lightbulb, Target, User, Search, PenTool, Code, Rocket, Play } from 'lucide-react';
import { Terminal } from 'lucide-react'; // 👈 Import Terminal icon
import { } from 'react'; // 👈 Import useState
import { AnimatePresence } from 'framer-motion'; // 👈 Import AnimatePresence

// --- (CustomCursor and AnimatedText components remain the same) ---
const CustomCursor = () => {
    // ... no changes needed here ...
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const onMouseMove = (e) => setPosition({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMouseMove);

    const onMouseOver = (e) => {
      if (e.target.closest('a, button, [data-hover]')) setIsHovering(true);
    };
    const onMouseOut = (e) => {
      if (e.target.closest('a, button, [data-hover]')) setIsHovering(false);
    };
    
    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);
    
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
    };
  }, []);

  return (
    <motion.div
      className="pointer-events-none fixed z-50 rounded-full bg-black mix-blend-difference"
      style={{ left: position.x, top: position.y }}
      animate={{ width: isHovering ? 40 : 12, height: isHovering ? 40 : 12, x: '-50%', y: '-50%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    />
  );
};
const AnimatedText = ({ text, className }) => {
    // ... no changes needed here ...
    const container = { hidden: { opacity: 0 }, visible: (i = 1) => ({ opacity: 1, transition: { staggerChildren: 0.04, delayChildren: 0.04 * i }})};
    const child = { visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 12, stiffness: 100 }}, hidden: { opacity: 0, y: 20, transition: { type: 'spring', damping: 12, stiffness: 100 }}};

    return (
        <motion.div className={`overflow-hidden ${className}`} variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.8 }}>
            {text.split(' ').map((word, index) => (
                <motion.span key={index} className="inline-block mr-[0.25em]" variants={child}>{word}</motion.span>
            ))}
        </motion.div>
    );
};

// --- The Impressive Manifesto Section (with Animated Output) ---

// --- The Impressive Manifesto Section (Executable Code & Final Output) ---
const ManifestoSection = () => {
    const manifestoRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: manifestoRef,
        offset: ['start end', 'end end']
    });

    const [showOutput, setShowOutput] = useState(false);

    // New, executable JavaScript code
    const codeContent = [
      "// Simulate the project pipeline",
      "const projectPipeline = new Promise((resolve, reject) => {",
      "  const clientBrief = { clientName: 'Your Business' };",
      "  console.log(' Brief received...');",
      "  resolve(clientBrief);",
      "});",
      "",
      "projectPipeline",
      "  .then(brief => {",
      "    console.log(' Strategy phase initiated...');",
      "    return { ...brief, product: 'Market-Ready Solution' };",
      "  })",
      "  .then(finalProduct => {",
      "    console.log(' Deploying to production...');",
      "    const outputMessage = `For '${finalProduct.clientName}', we successfully transformed a core vision into a fully-developed, ${finalProduct.product}. Our process ensured a strategic, innovative, and impactful launch. Status: Complete `;",
      "    console.log(outputMessage);",
      "  });",
    ];

    // Updated syntax highlighter for the new code
    const highlightSyntax = (line) => {
        return line
            .replace(/\b(new|Promise|const|return)\b/g, `<span class="text-pink-500">$&</span>`)
            .replace(/\b(resolve|then|console.log)\b/g, `<span class="text-blue-400">$&</span>`)
            .replace(/\b(projectPipeline|clientBrief|brief|finalProduct|outputMessage)\b/g, `<span class="text-cyan-400">$&</span>`)
            .replace(/('.*?')|(`.*?`)/g, `<span class="text-orange-400">$&</span>`)
            .replace(/(\/\/.*)/g, `<span class="text-green-600">$&</span>`);
    };
    
    // The final, layman-friendly output that matches the code
    const outputString = "For 'Your Business', we successfully transformed a core vision into a fully-developed, Market-Ready Solution. Our process ensured a strategic, innovative, and impactful launch. Status: Complete ";
    
    const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.015 } } };
    const charVariants = { hidden: { opacity: 0 }, visible: { opacity: 1 } };

    const handleViewOutput = () => {
        setShowOutput(true);
        const nextSection = document.getElementById('story-bento-grid');
        if (nextSection) {
            setTimeout(() => {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            }, 10000);
        }
    };

    return (
        <section ref={manifestoRef} className="py-24 sm:py-32 bg-white border-y border-slate-200">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto font-mono text-sm sm:text-base lg:text-lg leading-relaxed">
                    {codeContent.map((line, index) => {
                        const start = index / codeContent.length;
                        const end = start + (1 / codeContent.length);
                        const backgroundSize = useTransform(scrollYProgress, [start, end], ["0% 100%", "100% 100%"]);
                        
                        return (
                            <div key={index} className="flex">
                                <span className="w-8 text-right text-gray-400 select-none">{index + 1}</span>
                                <p className="flex-1 ml-6 text-gray-300 whitespace-pre-wrap break-words">
                                    <motion.span
                                        style={{ backgroundSize }}
                                        className="bg-gradient-to-r from-black to-black bg-no-repeat text-transparent bg-clip-text"
                                        dangerouslySetInnerHTML={{ __html: line ? highlightSyntax(line) : '&nbsp;' }}
                                    />
                                </p>
                            </div>
                        );
                    })}
                </div>
                
                <motion.div 
                    className="mt-12 flex justify-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                >
                    <button onClick={handleViewOutput} data-hover className="flex items-center gap-2 rounded-md bg-black px-6 py-3 font-semibold text-white transition-colors hover:bg-gray-800">
                        <Play size={18} /> View Output
                    </button>
                </motion.div>

                <AnimatePresence>
                    {showOutput && (
                        <motion.div
                            initial={{ opacity: 0, y: 20, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: 20, height: 0 }}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            className="max-w-4xl mx-auto mt-8 overflow-hidden"
                        >
                            <div className="bg-[#1a1a1a] rounded-lg border border-slate-700 shadow-2xl">
                                <div className="flex items-center gap-2 p-3 bg-slate-800 border-b border-slate-700">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    <p className="ml-auto text-sm text-slate-400">/output.txt</p>
                                </div>
                                <div className="p-6 text-lg sm:text-xl font-sans text-white flex items-start gap-3"> {/* 👈 text-white applied */}
                                    <Terminal size={24} className="flex-shrink-0 text-green-400 mt-1"/>
                                    <motion.p variants={containerVariants} initial="hidden" animate="visible" className="text-white">
                                        {outputString.split('').map((char, index) => (
                                            <motion.span key={index} variants={charVariants}>{char}</motion.span>
                                        ))}
                                    </motion.p>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    )
}

const AboutPage = () => {
    // ... (useEffect and data arrays remain the same) ...
  useEffect(() => {
    document.title = 'About Us | SFON Technologies';
    window.scrollTo(0, 0);
  }, []);
  
  const values = [
    { icon: <Users />, title: 'Client-Centric Approach', description: 'We place our clients at the core of our operations, ensuring every solution is tailored to their unique needs.' },
    { icon: <Medal />, title: 'Excellence in Delivery', description: 'Our commitment to the highest standards ensures quality, efficiency, and meticulous attention to detail.' },
    { icon: <Lightbulb />, title: 'Continuous Innovation', description: 'We thrive on exploring new ideas and technologies to solve the most complex challenges.' },
    { icon: <Target />, title: 'Result-Oriented Focus', description: 'Our success is measured by the tangible, impactful outcomes we create for our clients.' },
  ];

  const approach = [
      { icon: <Search />, title: "01. Discovery", description: "We start by deeply understanding your goals, challenges, and the unique landscape of your industry."},
      { icon: <PenTool />, title: "02. Strategy & Design", description: "We craft a bespoke strategy and intuitive design, focusing on a seamless user experience."},
      { icon: <Code />, title: "03. Development", description: "Our expert engineers build robust, scalable solutions using cutting-edge technologies."},
      { icon: <Rocket />, title: "04. Deployment & Growth", description: "We ensure a smooth launch and provide ongoing support to help you scale and succeed."},
  ]

  const team = [
    { name: "Dr. Syeda Amtul Yafe", position: 'CEO' },
    { name: "Tripuresh Pandey", position: 'CTO' },
    { name: "Qutubuddin Owaisi", position: 'COO' },
    { name: "Syed Mohammed Ghouse", position: 'Sr. Manager Ops & Tech' },
 
  ];

    const horizontalScrollRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: horizontalScrollRef, offset: ['start start', 'end end'] });
    const x = useTransform(scrollYProgress, [0, 1], ['0%', '-66.67%']);

    return (
        <>
            <CustomCursor />
            <div className="bg-slate-50 text-black font-sans">
                {/* <div className="flex min-h-screen flex-col items-center justify-center text-center p-4"> */}
                  <div className="relative container mx-auto flex min-h-[80vh] flex-col items-center justify-center text-center p-4 overflow-hidden">
                          <motion.div className="absolute top-[10%] left-[10%] w-72 h-72 bg-blue-300/50 rounded-full blur-3xl" animate={{ scale: [1, 1.2, 1], y: [0, 20, 0]}} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />
                          <motion.div className="absolute bottom-[20%] right-[15%] w-64 h-64 bg-purple-300/50 rounded-full blur-3xl" animate={{ scale: [1, 1.1, 1], x: [0, -20, 0]}} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }} />
                    <h1 className="text-5xl font-bold tracking-tighter sm:text-7xl lg:text-8xl">
                        <AnimatedText text="Ideas into" />
                        <AnimatedText text="Impact." />
                    </h1>
                    <AnimatedText text="We are a technology partner dedicated to building powerful, innovative solutions that drive real-world business results." className="mt-8 max-w-3xl text-lg sm:text-xl text-slate-600" />
                </div>
                
                <ManifestoSection />

                <div id="story-bento-grid" className="container mx-auto px-4 py-20">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
                        <div data-hover className="md:col-span-2 rounded-2xl bg-white border border-slate-200 p-8">
                            <h2 className="text-3xl font-bold">Our Story</h2>
                            <p className="mt-4 text-slate-600">Founded in 2025, SFON began with a vision to bridge the gap between complex technology and real-world business challenges. We've grown into a comprehensive technology partner for multiple industries.</p>
                        </div>
                        {values.map((value) => (
                            <div data-hover key={value.title} className="rounded-2xl bg-white border border-slate-200 p-6">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-600">{value.icon}</div>
                                <h3 className="mt-4 font-bold">{value.title}</h3>
                                <p className="mt-2 text-sm text-slate-500">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
                
                <div className="container mx-auto px-4 py-20">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl">Our Approach</h2>
                        <p className="mt-4 max-w-2xl mx-auto text-lg sm:text-xl text-slate-600">A proven process for turning ambitious ideas into market-leading products.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {approach.map(step => (
                            <div data-hover key={step.title} className="rounded-2xl bg-white border border-slate-200 p-8">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-800 mb-6">{step.icon}</div>
                                <h3 className="text-xl font-bold">{step.title}</h3>
                                <p className="mt-2 text-slate-500">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- RESPONSIVE Leadership Section --- */}
<section className="py-20">
    {/* Desktop: Horizontal Scroll */}
    <div ref={horizontalScrollRef} className="relative hidden h-[300vh] lg:block">
        <div className="sticky top-0 grid h-screen grid-cols-3 items-center gap-8">
            <div className="col-span-1 px-8">
                <h2 className="text-5xl font-bold tracking-tighter text-black">Meet the Leadership</h2>
            </div>
            <div className="col-span-2 flex h-full items-center overflow-hidden">
                <motion.div style={{ x }} className="flex gap-8 px-4">
                    {team.map((member) => (
                        <div key={member.position} data-hover className="relative h-[60vh] w-[45vh] flex-shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                            <div className="flex h-full w-full items-center justify-center bg-slate-100">
                                <User className="h-24 w-24 text-slate-300"/>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent"/>
                            <div className="absolute bottom-0 left-0 p-6">
                                <h3 className="text-2xl font-bold text-black">{member.name}</h3>
                                <p className="text-blue-600">{member.position}</p>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    </div>

    {/* Mobile & Tablet: Vertical Grid */}
    <div className="container mx-auto block px-4 lg:hidden">
         <h2 className="mb-12 text-4xl font-bold tracking-tighter text-black sm:text-5xl">Meet the Leadership</h2>
         <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {team.map((member) => (
                <div key={member.position} data-hover className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <div className="flex aspect-square w-full items-center justify-center bg-slate-100">
                        <User className="h-24 w-24 text-slate-300"/>
                    </div>
                    <div className="p-6">
                        <h3 className="text-2xl font-bold text-black">{member.name}</h3>
                        <p className="text-blue-600">{member.position}</p>
                    </div>
                </div>
            ))}
         </div>
    </div>
</section>
                
                {/* <div className="h-screen flex flex-col items-center justify-center text-center p-4">
                    <AnimatedText text="Let's build the future." className="text-5xl font-bold tracking-tighter sm:text-7xl" />
                    <motion.a href="/contact" data-hover className="mt-8 rounded-full bg-black px-8 py-4 text-lg font-bold text-white" whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 300 }}>
                        Get in Touch
                    </motion.a>
                </div> */}
            </div>
        </>
    );
};

export default AboutPage;