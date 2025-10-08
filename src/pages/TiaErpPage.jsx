import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Percent, Users, FileText, Zap } from 'lucide-react';

const stats = [
    { value: '20', label: 'Sale Counters' },
    { value: '3,000', label: 'Bills Per Day' },
    { value: '10,000', label: 'Transactions Per Day' },
    { value: '40,000', label: 'Data Records Per Day' },
    { value: '100,000+', label: 'Item Database' },
    { value: '300,000+', label: 'Batches & Rates' },
];

const impact = [
    { value: 35, label: 'Cost Reduction', icon: <Percent /> },
    { value: 60, label: 'Improved Customer Care', icon: <Users /> },
    { value: 80, label: 'Reduction in Info Flow Time', icon: <Zap /> },
    { value: 87, label: 'Paperwork Reduction', icon: <FileText /> },
    { value: 99.9, label: 'Information Accuracy', icon: <CheckCircle /> },
];

const features = [
    "Time Tested Stability & Flexibility",
    "Multi-Level Security (User, Supervisor, Manager)",
    "Complete Accounting from Purchase to Balance Sheet",
    "Specialized Billing Systems for Retail & Supply",
    "Switch Over Technology (Jump between screens instantly)",
    "Multiple Bills Open at Once",
    "Substitute & Generic Name Details",
    "Near Expiry Stock Prioritization",
    "Doctor Printed Prescription Facility",
    "Customer-wise Regular Medicines",
    "Online System: Auto Order & Invoice Management",
    "Inward/Outward DM & Quotations/Estimates",
    "Order Placing Lists (by Company, Supplier, etc.)",
    "Check Lists for All Transactions",
    "Purchase Return Tracking",
    "Daily Gross Profit & Cash Balance Checks",
    "User Rights, Modification Logs, Backup & Restore",
    "Advanced Reports (Expiry, Non-Moving, etc.)",
    "Over 150 Processes & Reports",
    "VAT/LBT Compatibility",
    "Pre-loaded with 50,000+ Items",
    "Bilingual User Manual (Hindi & English)",
];


const TIAERPPage = () => {
    return (
        // This is the main opening div for the whole component
        <div className="w-full bg-slate-50 font-sans text-black">
            
            {/* --- Hero Section --- */}
            <section className="relative min-h-screen w-full overflow-hidden pt-24">
                <div className="absolute inset-0 z-0 opacity-10">
                    <div className="absolute inset-0 flex flex-col gap-4 -translate-y-1/4">
                        {[...Array(3)].map((_, i) => (
                            <motion.div key={i} className="flex flex-col gap-4" animate={{ y: ['0%', '-100%'] }} transition={{ ease: 'linear', duration: 40, repeat: Infinity }}>
                                {[...stats, ...stats].map((stat, index) => (
                                    <div key={`${stat.label}-${index}`} className="text-8xl font-black text-slate-200 whitespace-nowrap">{stat.value}</div>
                                ))}
                            </motion.div>
                        ))}
                    </div>
                </div>
                <div className="relative z-10 container mx-auto px-4 flex flex-col justify-start">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter my-4">TIA.ERP 25</h1>
                        <p className="text-xl text-slate-600 max-w-3xl leading-relaxed">A high-performance enterprise solution for demanding retail environments, proven to deliver major reductions in cost and complexity.</p>
                    </motion.div>
                </div>
            </section>

            {/* --- Key Impact Metrics Section --- */}
            <section className="py-24 bg-white border-y border-slate-200">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16 max-w-3xl mx-auto">
                        <h2 className="text-5xl font-bold tracking-tighter">Measurable Impact</h2>
                        <p className="mt-4 text-xl text-slate-600">Engineered for real-world results you can see on your bottom line.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                        {impact.map((item, i) => (
                            <motion.div key={item.label} className="p-8 bg-slate-100/50 border border-slate-200/80 rounded-2xl text-center flex flex-col justify-center items-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}>
                                <div className="text-blue-600 mb-3">{React.cloneElement(item.icon, { size: 36, strokeWidth: 2 })}</div>
                                <div className="flex text-6xl font-bold text-black justify-center">
                                    <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 + 0.5 }}>
                                        {item.value}
                                    </motion.span>
                                    <span className="text-4xl mt-1">%</span>
                                </div>
                                <p className="mt-2 text-slate-600 font-medium text-center">{item.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- "Data Stream" Feature Wall --- */}
            <section className="py-24 relative overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16 max-w-3xl mx-auto">
                        <h2 className="text-5xl font-bold tracking-tighter">Feature Complete</h2>
                        <p className="mt-4 text-xl text-slate-600">From purchasing to balance sheets, TIA.ERP 25 covers 150+ processes and reports to run your entire operation.</p>
                    </div>
                    <div className="relative max-w-5xl mx-auto">
                        <div className="absolute inset-0 flex justify-between gap-4 opacity-5 pointer-events-none">
                            <div className="w-1/3 flex flex-col gap-4">
                                <motion.div className="flex flex-col gap-4" animate={{ y: '-100%' }} transition={{ ease: 'linear', duration: 90, repeat: Infinity, repeatType: 'reverse' }}>
                                    {[...features.slice(0, 6), ...features.slice(0, 6)].map((f, i) => <div key={i} className="text-4xl font-black text-slate-200 text-right">{f.split(' ')[0]}</div>)}
                                </motion.div>
                            </div>
                            <div className="w-1/3 flex flex-col gap-4">
                                <motion.div className="flex flex-col gap-4" animate={{ y: '100%' }} transition={{ ease: 'linear', duration: 120, repeat: Infinity, repeatType: 'reverse' }}>
                                    {[...features.slice(6, 12), ...features.slice(6, 12)].map((f, i) => <div key={i} className="text-4xl font-black text-slate-200 text-left">{f.split(' ')[0]}</div>)}
                                </motion.div>
                            </div>
                        </div>
                        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {features.slice(0, 12).map((feature, i) => (
                                <motion.div key={feature} className="p-6 bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.05 }}>
                                    <CheckCircle className="w-6 h-6 text-blue-600 mb-3" />
                                    <p className="font-semibold text-black">{feature}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        
        {/* Make sure this final closing div tag exists */}
        </div>
    );
};

export default TIAERPPage;