import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import TagCloud from 'TagCloud';
import {
  CreditCard, Building2, Server, Cloud, Brain, ShieldCheck, Cog, Smartphone, ChevronRight,
  Search, Lightbulb, Code, Rocket, CheckCircle, Repeat, Layers, Plus, Minus, Briefcase, HeartPulse, ShoppingBag, Factory, Plane, Car, GraduationCap, Zap, BookOpen, Workflow, Settings
} from 'lucide-react';

// --- Data ---
const services = [
  { id: 'fintech', icon: <CreditCard />, title: 'FinTech Solutions', description: 'Comprehensive technology solutions for financial services, from payment processing to regulatory compliance.', items: ['Payment Gateway Integration', 'Banking Infrastructure', 'Regulatory Compliance', 'Fraud Detection'], image: 'https://images.pexels.com/photos/8370752/pexels-photo-8370752.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { id: 'healthcare', icon: <Building2 />, title: 'Healthcare Technology', description: 'Digital transformation for healthcare providers, improving patient care and operational efficiency.', items: ['Electronic Medical Records (EMR)', 'Telemedicine Platforms', 'Healthcare Analytics', 'Patient Engagement'], image: 'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { id: 'saas', icon: <Server />, title: 'SaaS Development', description: 'End-to-end development of scalable, secure, and user-friendly software-as-a-service applications.', items: ['Custom SaaS Platforms', 'Multi-tenant Architecture', 'Subscription Management', 'API Integration'], image: 'https://images.pexels.com/photos/3183145/pexels-photo-3183145.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { id: 'cloud', icon: <Cloud />, title: 'Cloud Services', description: 'Comprehensive cloud solutions, from migration to optimization and management for modern businesses.', items: ['Cloud Migration Strategy', 'Multi-cloud Management', 'Cloud Security', 'Cost Optimization'], image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { id: 'ai', icon: <Brain />, title: 'AI & Machine Learning', description: 'Advanced AI solutions to automate processes, gain insights, and enhance decision-making capabilities.', items: ['Predictive Analytics', 'Natural Language Processing', 'Computer Vision', 'ML Models'], image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { id: 'security', icon: <ShieldCheck />, title: 'Cybersecurity', description: 'Comprehensive security solutions to protect your digital assets and maintain data integrity.', items: ['Security Audits', 'Penetration Testing', 'Incident Response', 'Threat Detection'], image: 'https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg?auto=compress&cs=tinysrgb&w=800' },
];
const approachSteps = [
    { num: "01", icon: <Search />, title: "Discovery & Analysis", description: "We begin by deeply understanding your business objectives, challenges, and technical requirements." }, 
    { num: "02", icon: <Lightbulb />, title: "Strategic Planning", description: "Our experts develop a comprehensive roadmap, outlining timelines, deliverables, and technology stack." }, 
    { num: "03", icon: <Layers />, title: "Design & Architecture", description: "We create detailed system architectures and intuitive user experience designs aligned with your vision." }, 
    { num: "04", icon: <Code />, title: "Agile Development", description: "Working in iterative cycles, we deliver functional software early and often while maintaining constant communication." }, 
    { num: "05", icon: <CheckCircle />, title: "Rigorous Testing", description: "We employ comprehensive testing, including automated, performance, and security validation." }, 
    { num: "06", icon: <Rocket />, title: "Deployment & Growth", description: "Our DevOps practices ensure a smooth launch, with ongoing support to help you scale and succeed." },
];
const industries = [
    { icon: <Briefcase />, title: 'Financial Services', image: 'https://images.pexels.com/photos/7788009/pexels-photo-7788009.jpeg?auto=compress&cs=tinysrgb&w=800' }, 
    { icon: <HeartPulse />, title: 'Healthcare', image: 'https://images.pexels.com/photos/3992933/pexels-photo-3992933.jpeg?auto=compress&cs=tinysrgb&w=800' }, 
    { icon: <ShoppingBag />, title: 'Retail & E-commerce', image: 'https://images.pexels.com/photos/325876/pexels-photo-325876.jpeg?auto=compress&cs=tinysrgb&w=800' }, 
    { icon: <Factory />, title: 'Manufacturing', image: 'https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=800' }, 
    // { icon: <Plane />, title: 'Travel & Hospitality', image: 'https://images.pexels.com/photos/219234/pexels-photo-219234.jpeg?auto=compress&cs=tinysrgb&w=800' }, 
    { icon: <Car />, title: 'Automotive', image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800' }, 
    { icon: <GraduationCap />, title: 'Education', image: 'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=800' }, 
    { icon: <Zap />, title: 'Energy & Utilities', image: 'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=800' },
];
const differentiators = [
    { icon: <BookOpen />, title: 'Deep Domain Expertise', description: 'Our teams include industry veterans who understand the nuances of your business.', className: "lg:col-span-2" },
    { icon: <Workflow />, title: 'End-to-End Solutions', description: 'From strategy to implementation and support, we provide complete technology partnership.' },
    { icon: <Settings />, title: 'Technology Agnostic', description: 'We select the best technologies for your specific needs, not a one-size-fits-all approach.' },
];
const faqs = [
    { question: "How do you ensure solution security?", answer: "Security is integrated into every phase of our development lifecycle, from architecture design to deployment and ongoing monitoring. We conduct regular audits and penetration testing to protect against evolving threats." },
    { question: "What is your typical project timeline?", answer: "Timelines vary by scope, but a typical project takes 3-6 months. We use agile methodologies to deliver value incrementally, often with an initial version launching much sooner." },
    { question: "Do you provide support after deployment?", answer: "Yes, we offer comprehensive support packages including maintenance, monitoring, and continuous improvement to ensure your solution remains effective and aligned with your business goals." },
];

// --- Sub-components ---

const AnimatedText = ({ text, className }) => {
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

const Marquee = ({ children, direction = 'left', className = '' }) => (
  <div className={`relative flex overflow-hidden ${className}`}>
    <motion.div
      className="flex whitespace-nowrap"
      animate={{ x: direction === 'left' ? ['0%', '-100%'] : ['-100%', '0%'] }}
      transition={{ ease: 'linear', duration: 80, repeat: Infinity }}
    >
      {children}{children}
    </motion.div>
  </div>
);

const FaqItem = ({ q, a }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 py-6" data-hover onClick={() => setIsOpen(!isOpen)}>
      <motion.div layout className="flex items-center justify-between cursor-pointer">
        <h3 className="text-xl font-semibold text-black">{q}</h3>
        <motion.div animate={{ rotate: isOpen ? 45 : 0 }} className="text-black">
          <Plus size={24} />
        </motion.div>
      </motion.div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: '16px' }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            className="overflow-hidden text-slate-600"
          >
            <p>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ApproachSection = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: targetRef, offset: ["start end", "end start"] });
    const pathLength = useTransform(scrollYProgress, [0.1, 0.7], [0, 1]);

    return(
        <div ref={targetRef} className="container mx-auto px-4 py-24">
            <div className="text-center mb-20 max-w-3xl mx-auto">
                <h2 className="text-5xl font-bold tracking-tighter">Our Approach</h2>
                <p className="mt-4 text-xl text-slate-600">A proven, six-step process for turning ambitious ideas into market-leading products.</p>
            </div>
            <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 items-start">
                <div className="absolute top-12 left-8 md:left-1/2 w-px h-full lg:left-1/5">
                    <svg width="1" height="100%" className="h-full" preserveAspectRatio="none">
                         <motion.path d="M 0 0 V 100%" stroke="rgba(0,0,0,0.1)" strokeWidth="2" fill="none" />
                         <motion.path d="M 0 0 V 100%" stroke="#3b82f6" strokeWidth="2" fill="none" style={{ pathLength }} />
                    </svg>
                </div>
                {approachSteps.map((step, index) => {
                    const stepRef = useRef(null);
                    const isInView = useInView(stepRef, { margin: "-40% 0px -40% 0px" });
                    const gridPlacement = index < 3 ? 'lg:col-start-1' : 'lg:col-start-3';
                    return (
                        <div ref={stepRef} key={index} className={`flex gap-6 items-start md:col-span-2 lg:col-span-2 ${gridPlacement}`} style={{ marginTop: index > 0 ? '6rem' : '0' }}>
                            <motion.div className="flex h-16 w-16 items-center justify-center rounded-full border-2 bg-slate-50 shrink-0" animate={{ borderColor: isInView ? '#3b82f6' : '#e2e8f0', scale: isInView ? 1.1 : 1 }} transition={{ duration: 0.3 }}>
                                <span className={`text-2xl font-bold transition-colors ${isInView ? 'text-blue-600' : 'text-slate-400'}`}>{step.num}</span>
                            </motion.div>
                            <motion.div animate={{ opacity: isInView ? 1 : 0.3 }} transition={{ duration: 0.3 }}>
                                <h3 className="text-2xl font-bold">{step.title}</h3>
                                <p className="mt-2 text-slate-500">{step.description}</p>
                            </motion.div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const KineticGlobeSection = () => {
    useEffect(() => {
        const container = '.tagcloud';
        const texts = [ 'FinTech', 'Healthcare', 'SaaS', 'Cloud', 'AI/ML', 'Security', 'React', 'Node.js', 'Python', 'AWS', 'Kubernetes', 'Go', 'Innovation', 'Scalability', 'UX/UI', 'DevOps', 'Agile', 'Impact' ];
        
        // Responsive radius based on screen width
        const getRadius = () => {
            if (window.innerWidth < 640) return 150; // mobile
            if (window.innerWidth < 1024) return 200; // tablet
            return 300; // desktop
        };
        
        const options = { 
            radius: getRadius(), 
            maxSpeed: 'fast', 
            initSpeed: 'fast', 
            direction: 135, 
            keep: true 
        };
        const tagCloudInstance = TagCloud(container, texts, options);
        
        // Handle window resize
        const handleResize = () => {
            tagCloudInstance.update({ radius: getRadius() });
        };
        window.addEventListener('resize', handleResize);
        
        return () => { 
            window.removeEventListener('resize', handleResize);
            tagCloudInstance.destroy(); 
        };
    }, []);

    return (
        <div className="py-16 sm:py-24">
            <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
                <div className="lg:w-1/2 text-center lg:text-left">
                    <h2 className="text-4xl sm:text-5xl font-bold tracking-tighter">Technology at the Core</h2>
                    <p className="mt-4 text-lg sm:text-xl text-slate-600 max-w-lg mx-auto lg:mx-0">We speak the language of modern technology. Our expertise spans across the most effective platforms and frameworks to build solutions that are not just functional, but future-proof.</p>
                </div>
                <div className="lg:w-1/2 flex justify-center items-center w-full h-[350px] sm:h-[450px] lg:h-[600px] overflow-hidden">
                    <div className="tagcloud text-blue-600 font-semibold text-sm sm:text-base"></div>
                </div>
            </div>
        </div>
    );
};

// --- Main Page Component ---
const ServicesPage = () => {
  useEffect(() => { document.title = 'Services | SFON Technologies'; window.scrollTo(0, 0); }, []);
  const [activeService, setActiveService] = useState(services[0].id);

  return (
    <div className="bg-slate-50 font-sans text-black">
      <div className="relative container mx-auto flex min-h-[80vh] flex-col items-center justify-center text-center p-4 overflow-hidden">
        <motion.div className="absolute top-[10%] left-[10%] w-72 h-72 bg-blue-300/50 rounded-full blur-3xl" animate={{ scale: [1, 1.2, 1], y: [0, 20, 0]}} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.div className="absolute bottom-[20%] right-[15%] w-64 h-64 bg-purple-300/50 rounded-full blur-3xl" animate={{ scale: [1, 1.1, 1], x: [0, -20, 0]}} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }} />
        <div className="relative z-10">
            <h1 className="text-6xl font-bold tracking-tighter sm:text-8xl lg:text-9xl"><AnimatedText text="Our Services" /></h1>
            <AnimatedText text="Comprehensive technology solutions designed to transform your business and drive innovation through expert implementation." className="mt-8 max-w-3xl text-xl text-slate-600" />
        </div>
      </div>

      <KineticGlobeSection />

      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-3">
          <div className="lg:sticky lg:top-24 h-fit">
            <h2 className="text-4xl font-bold mb-8">Core Service Offerings</h2>
            <ul>{services.map(s => <li key={s.id}><a href={`#${s.id}`} onClick={e => { e.preventDefault(); document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' });}} className={`flex items-center gap-4 p-4 rounded-lg transition-all duration-300 ${activeService === s.id ? 'bg-white shadow-sm' : 'hover:bg-slate-100'}`}><div className={`flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-300 ${activeService === s.id ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'}`}>{s.icon}</div><span className={`text-lg font-semibold transition-all duration-300 ${activeService === s.id ? 'text-black' : 'text-slate-500'}`}>{s.title}</span></a></li>)}</ul>
          </div>
          <div className="lg:col-span-2 space-y-24">{services.map(s => { const ref = useRef(null); const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" }); useEffect(() => { if (isInView) setActiveService(s.id);}, [isInView, s.id]); return (<div id={s.id} ref={ref} key={s.id} className="space-y-8 py-8"><h3 className="text-4xl font-bold">{s.title}</h3><div className="overflow-hidden rounded-2xl border border-slate-200"><img src={s.image} alt={s.title} className="w-full h-64 object-cover" /></div><p className="text-xl text-slate-600">{s.description}</p><div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{s.items.map(i => (<div key={i} className="flex items-center gap-3"><CheckCircle size={20} className="text-blue-600 flex-shrink-0" /><span>{i}</span></div>))}</div></div>);})}</div>
        </div>
      </div>

      <div className="py-24 bg-white border-y border-slate-200">
          <div className="container mx-auto px-4">
              <div className="text-center mb-16 max-w-3xl mx-auto"><h2 className="text-5xl font-bold tracking-tighter">What Sets Us Apart</h2><p className="mt-4 text-xl text-slate-600">Our approach is built on a foundation of deep expertise, holistic solutions, and technological flexibility.</p></div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">{differentiators.map((item, i) => (<motion.div key={i} className={`rounded-2xl border border-slate-200 p-8 flex flex-col gap-4 bg-slate-100/50 hover:bg-white hover:shadow-lg transition-all duration-300 ${item.className}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}><div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">{item.icon}</div><h3 className="text-2xl font-bold">{item.title}</h3><p className="text-slate-600">{item.description}</p></motion.div>))}</div>
          </div>
      </div>

      <ApproachSection />

    {/* --- UPGRADED: Industries Showcase Section --- */}
<div className="py-24">
  <div className="text-center mb-16 container mx-auto px-4">
    <h2 className="text-5xl font-bold tracking-tighter">Industries We Empower</h2>
  </div>
  <Marquee className="py-4">
    {[...industries, ...industries].map((industry, index) => (
      <div key={`${industry.title}-${index}`} className="group relative w-80 h-96 mx-4 flex-shrink-0 overflow-hidden rounded-2xl">
        <img src={industry.image} alt={industry.title} className="absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-110"/>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"/>
        <div className="absolute bottom-0 left-0 p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white mb-4">
            {industry.icon}
          </div>
          <h3 className="text-2xl font-bold text-white">{industry.title}</h3>
        </div>
      </div>
    ))}
  </Marquee>
</div>
      
      {/* --- CORRECTED: FAQ Section --- */}
      <div className="py-24 bg-white border-t border-slate-200">
          <div className="container mx-auto px-4">
              <div className="text-center mb-16 max-w-3xl mx-auto">
                  <h2 className="text-5xl font-bold tracking-tighter">Frequently Asked Questions</h2>
              </div>
              <div className="max-w-3xl mx-auto">
                  {faqs.map((faq, i) => <FaqItem key={i} q={faq.question} a={faq.answer} />)}
              </div>
          </div>
      </div>

      
    </div>
  );
};

export default ServicesPage;