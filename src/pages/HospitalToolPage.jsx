import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    ArrowLeft, DollarSign, FileText, TestTube, Megaphone, Activity, Users, Pill, Stethoscope
} from 'lucide-react';

// --- UPDATED: Modules list now includes all 7 items ---
const modules = [
  { 
    id: 'billing', 
    name: "IP/OP Billing", 
    description: "Seamlessly manage billing for both inpatient and outpatient services with an integrated financial module.",
    icon: DollarSign,
    color: "blue"
  },
  { 
    id: 'records', 
    name: "Doctors Nurses On Line Working / Patients Records", 
    description: "A unified, secure platform for clinical staff to access and manage electronic health records in real-time.",
    icon: FileText,
    color: "purple"
  },
  { 
    id: 'investigation', 
    name: "Investigation Management", 
    description: "Efficiently track and manage all lab orders, from sample collection to result delivery, enhancing diagnostic workflows.",
    icon: TestTube,
    color: "cyan"
  },
  { 
    id: 'marketing', 
    name: "Public Relations Marketing and Health Packages", 
    description: "Engage with your community and create custom health packages with integrated marketing and PR tools.",
    icon: Megaphone,
    color: "amber"
  },
  { 
    id: 'accounting', 
    name: "Financial Accounting", 
    description: "A complete hospital accounting system for ledgers, balance sheets, and comprehensive financial reporting.",
    icon: Activity,
    color: "green"
  },
  { 
    id: 'hr', 
    name: "HR Management", 
    description: "Streamline staff scheduling, payroll, and credentialing to support your most valuable asset: your hospital staff.",
    icon: Users,
    color: "pink"
  },
  { 
    id: 'pharmacy', 
    name: "Pharmacy", 
    description: "Oversee inventory, manage prescriptions, and reduce errors with our integrated pharmacy system for optimal patient safety.",
    icon: Pill,
    color: "rose"
  }
];

// --- Mockup Components for Each Feature ---
const BillingMockup = () => (<div className="w-full h-full p-6 space-y-4 bg-white rounded-lg"><h3 className="font-bold text-slate-900">Billing Overview</h3><div className="h-24 bg-blue-100 rounded-lg border border-blue-200 flex items-center p-4 text-blue-600"><DollarSign className="w-8 h-8 mr-4"/><div><p className="text-sm">Revenue</p><p className="text-xl font-bold">$1.25M</p></div></div><div className="h-12 bg-slate-100 rounded-lg border border-slate-200"/><div className="h-12 bg-slate-100 rounded-lg border border-slate-200"/></div>);
const RecordsMockup = () => (<div className="w-full h-full p-6 space-y-4 bg-white rounded-lg"><h3 className="font-bold text-slate-900">Patient Records</h3><div className="h-24 bg-purple-100 rounded-lg border border-purple-200 flex items-center p-4 text-purple-600"><FileText className="w-8 h-8 mr-4"/><div><p className="text-sm">Jane Doe</p><p className="text-xl font-bold">Vitals Stable</p></div></div><div className="h-24 bg-slate-100 rounded-lg border border-slate-200"/></div>);
const InvestigationMockup = () => (<div className="w-full h-full p-6 space-y-4 bg-white rounded-lg"><h3 className="font-bold text-slate-900">Lab Results</h3><div className="h-32 bg-cyan-100 rounded-lg border border-cyan-200 flex items-center justify-center text-cyan-600"><TestTube className="w-10 h-10"/></div><div className="h-12 bg-slate-100 rounded-lg border border-slate-200"/></div>);
const MarketingMockup = () => (<div className="w-full h-full p-6 space-y-4 bg-white rounded-lg"><h3 className="font-bold text-slate-900">Health Packages</h3><div className="h-20 bg-amber-100 rounded-lg border border-amber-200"/><div className="h-20 bg-slate-100 rounded-lg border border-slate-200"/><div className="h-12 bg-slate-100 rounded-lg border border-slate-200"/></div>);
const AccountingMockup = () => (<div className="w-full h-full p-6 space-y-4 bg-white rounded-lg"><h3 className="font-bold text-slate-900">Financial Accounting</h3><div className="h-32 bg-green-100 rounded-lg border border-green-200"/><div className="h-16 bg-slate-100 rounded-lg border border-slate-200"/></div>);
const HRMockup = () => (<div className="w-full h-full p-6 space-y-4 bg-white rounded-lg"><h3 className="font-bold text-slate-900">Staff Management</h3><div className="h-40 bg-pink-100 rounded-lg border border-pink-200 flex items-center justify-center text-pink-600"><Users className="w-10 h-10"/></div></div>);
const PharmacyMockup = () => (<div className="w-full h-full p-6 space-y-4 bg-white rounded-lg"><h3 className="font-bold text-slate-900">Pharmacy</h3><div className="h-12 bg-rose-100 rounded-lg border border-rose-200"/><div className="h-12 bg-slate-100 rounded-lg border border-slate-200"/><div className="h-12 bg-slate-100 rounded-lg border border-slate-200"/></div>);

const moduleMockups = { billing: <BillingMockup/>, records: <RecordsMockup/>, investigation: <InvestigationMockup/>, marketing: <MarketingMockup/>, accounting: <AccountingMockup/>, hr: <HRMockup/>, pharmacy: <PharmacyMockup/> };

const FeatureSlide = ({ module, reverse = false }) => (
    <section className="h-screen w-full snap-start flex items-center justify-center p-4">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div className={`lg:order-${reverse ? 2 : 1}`} initial={{ opacity: 0, x: reverse ? 50 : -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ amount: 0.5 }} transition={{ duration: 0.8, ease: 'easeOut' }}>
                <div className={`flex h-16 w-16 items-center justify-center rounded-full mb-6 bg-${module.color}-100 text-${module.color}-600`}>
                    <module.icon size={32}/>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">{module.name}</h2>
                <p className="text-lg md:text-xl text-slate-600 max-w-lg">{module.description}</p>
            </motion.div>
            <motion.div className={`lg:order-${reverse ? 1 : 2}`} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ amount: 0.5 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
                <div className="p-4 bg-slate-200/50 rounded-2xl shadow-2xl">
                    {moduleMockups[module.id]}
                </div>
            </motion.div>
        </div>
    </section>
);

const HospitalToolPage = () => {
    return (
        <div className="w-full bg-slate-50 font-sans text-black snap-y snap-mandatory h-screen overflow-y-scroll overflow-x-hidden">
            <div className="fixed top-8 left-8 z-50">
              
            </div>
            
            <section className="h-screen w-full snap-start relative flex flex-col justify-center items-center text-center p-4">
                <div className="absolute inset-0 z-0 opacity-10"><video src="/medical-bg.mp4" autoPlay muted loop className="h-full w-full object-cover"/></div>
                <div className="absolute inset-0 z-10 bg-gradient-to-b from-slate-50/30 via-slate-50/80 to-slate-50"/>
                <div className="relative z-20">
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="text-6xl md:text-8xl font-black tracking-tighter mb-4">Aristotle Medics</motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-xl text-slate-600 max-w-3xl leading-relaxed mx-auto">A comprehensive digital tool designed to streamline clinical processes, enhance patient care, and ensure data security.</motion.p>
                </div>
            </section>
            
            <section className="h-screen w-full snap-start flex items-center justify-center text-center p-4">
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ amount: 0.7 }} transition={{ duration: 1 }}>
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter max-w-4xl">Hospital management is complex. Aristotle Medics makes it <span className="text-blue-600">simple</span>.</h2>
                </motion.div>
            </section>

            {modules.map((module, index) => (
                <FeatureSlide key={module.id} module={module} reverse={index % 2 !== 0} />
            ))}

            <section className="h-screen w-full snap-start relative flex flex-col justify-center items-center text-center p-4 bg-black text-white">
                <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-white">Ready for a Demo?</h2>
                <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-400">See Aristotle Medics in action. Schedule a personalized demo with our team today.</p>
                <motion.div className="mt-12" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link to="/contact" className="inline-block rounded-full bg-white px-8 py-4 text-lg font-semibold text-black">Request a Demo</Link>
                </motion.div>
            </section>
        </div>
    );
};

export default HospitalToolPage;