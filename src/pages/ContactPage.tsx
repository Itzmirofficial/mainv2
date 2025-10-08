import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Send, Phone, Mail, MapPin, Loader2, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import emailjs from '@emailjs/browser';

// --- Sub-components ---
const AnimatedText = ({ text, className }) => {
    const container = { hidden: { opacity: 0 }, visible: (i = 1) => ({ opacity: 1, transition: { staggerChildren: 0.04, delayChildren: 0.04 * i }})};
    const child = { visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 12, stiffness: 100 }}, hidden: { opacity: 0, y: 20, transition: { type: 'spring', damping: 12, stiffness: 100 }}};
    return ( <motion.div className={`overflow-hidden ${className}`} variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.8 }}> {text.split(' ').map((word, index) => (<motion.span key={index} className="inline-block mr-[0.25em]" variants={child}>{word}</motion.span>))} </motion.div> );
};

const AnimatedInput = ({ id, label, value, onChange, type = 'text', as = 'input', required = false, ...props }) => {
    const Component = as;
    return (
        <div className="relative">
            <Component id={id} name={id} type={type} value={value} onChange={onChange} required={required} className="peer block w-full appearance-none bg-transparent pt-3 pb-2 focus:outline-none" placeholder=" " {...props} />
            <label htmlFor={id} className={`absolute top-3 left-0 text-slate-500 transition-all duration-300 pointer-events-none peer-focus:-top-3 peer-focus:text-sm peer-focus:text-blue-600 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 -top-3 text-sm text-blue-600`}>
                {label}
            </label>
            <div className="absolute bottom-0 left-0 h-0.5 w-full bg-slate-200" />
            <div className="absolute bottom-0 left-0 h-0.5 w-full bg-blue-600 scale-x-0 peer-focus:scale-x-100 transition-transform duration-300" />
        </div>
    );
};

const ContactPage = () => {
  useEffect(() => {
    document.title = 'Contact Us | SFON Technologies';
    window.scrollTo(0, 0);
    emailjs.init("D_oAoKvLaE1KVEVGB"); // Your EmailJS public key
  }, []);

  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', service: '', message: '' });
  const [formStatus, setFormStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    try {
      const templateParams = { from_name: formData.name, from_email: formData.email, phone: formData.phone, company: formData.company, service: formData.service, message: formData.message, to_email: 'khanmirabdulaziz1@gmail.com' };
      const result = await emailjs.send('service_r2gaxbi', 'template_rd9tpdg', templateParams);

      if (result.status === 200) {
        setFormStatus('success');
        setFormData({ name: '', email: '', phone: '', company: '', service: '', message: '' });
      } else { setFormStatus('error'); }
    } catch (error) {
      console.error('Email sending failed:', error);
      setFormStatus('error');
    }
  };

  const contactInfo = [
    { icon: <Phone />, title: 'Phone', details: ['040-45087316'] },
    { icon: <Mail />, title: 'Email', details: ['info@sfontechnologies.com'] },
  ];

  return (
    <div className="bg-slate-50 font-sans text-black">
      {/* --- Hero Section --- */}
      <div className="relative container mx-auto flex min-h-[70vh] flex-col items-center justify-center text-center p-4 overflow-hidden">
        <motion.div className="absolute top-[10%] left-[10%] w-72 h-72 bg-blue-300/30 rounded-full blur-3xl" animate={{ scale: [1, 1.2, 1], y: [0, 20, 0]}} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.div className="absolute bottom-[20%] right-[15%] w-64 h-64 bg-purple-300/30 rounded-full blur-3xl" animate={{ scale: [1, 1.1, 1], x: [0, -20, 0]}} transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }} />
        <div className="relative z-10">
            <h1 className="text-6xl font-bold tracking-tighter sm:text-8xl lg:text-9xl"><AnimatedText text="Let's Connect." /></h1>
            <AnimatedText text="We're here to answer your questions and help you build the future." className="mt-8 max-w-3xl text-xl text-slate-600" />
        </div>
      </div>

      {/* --- Main Contact Section --- */}
      <div className="container mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-5">
          {/* Left: Form */}
          <motion.div 
            className="lg:col-span-3 bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
              <h2 className="text-4xl font-bold mb-8">Start a Conversation</h2>
              <AnimatePresence>
                {formStatus && (
                  <motion.div initial={{ opacity: 0, height: 0, marginBottom: 0 }} animate={{ opacity: 1, height: 'auto', marginBottom: '24px' }} exit={{ opacity: 0, height: 0, marginBottom: 0 }} className={`p-4 rounded-lg text-center ${formStatus === 'success' ? 'bg-green-100 text-green-800' : formStatus === 'error' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
                    {formStatus === 'success' && "Your message has been sent! We'll be in touch soon."}
                    {formStatus === 'error' && "There was an error. Please try again."}
                    {formStatus === 'sending' && "Sending your message..."}
                  </motion.div>
                )}
              </AnimatePresence>
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
                  <AnimatedInput id="name" label="Your Name*" value={formData.name} onChange={handleChange} required />
                  <AnimatedInput id="email" label="Email Address*" type="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
                  <AnimatedInput id="phone" label="Phone Number" type="tel" value={formData.phone} onChange={handleChange} />
                  <AnimatedInput id="company" label="Company Name" value={formData.company} onChange={handleChange} />
                </div>
                <div className="relative">
                    <select id="service" name="service" value={formData.service} onChange={handleChange} className="peer block w-full appearance-none bg-transparent pt-3 pb-2 focus:outline-none border-b border-slate-200 focus:border-blue-600">
                        <option value="">Select a service</option><option value="fintech">FinTech</option><option value="healthcare">Healthcare</option><option value="saas">SaaS</option><option value="other">Other</option>
                    </select>
                    <label htmlFor="service" className="absolute -top-3 left-0 text-sm text-blue-600">Service of Interest</label>
                </div>
                <AnimatedInput id="message" label="Your Message*" as="textarea" rows={4} value={formData.message} onChange={handleChange} required />
                <motion.button type="submit" disabled={formStatus === 'sending'} data-hover className="w-full flex items-center justify-center gap-2 rounded-full bg-black px-8 py-4 text-lg font-bold text-white" whileHover={{ scale: 1.02 }} transition={{ type: 'spring', stiffness: 300 }}>
                  <AnimatePresence mode="wait">{formStatus === 'sending' ? (<motion.div key="loader"><Loader2 className="animate-spin" /></motion.div>) : (<motion.div key="text" className="flex items-center gap-2">Send Message <Send size={18} /></motion.div>)}</AnimatePresence>
                </motion.button>
              </form>
          </motion.div>

          {/* Right: Contact Info */}
          <div className="lg:col-span-2 space-y-8 lg:pt-16">
              <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}>
                  <div className="space-y-6">
                      {contactInfo.map((info, i) => (<div key={i} className="flex items-start gap-6"><div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-blue-600 border border-slate-200 shadow-sm">{info.icon}</div><div><h3 className="text-xl font-bold text-black">{info.title}</h3>{info.details.map((detail, j) => ( <a href={info.title === 'Phone' ? `tel:${detail}` : `mailto:${detail}`} key={j} className="text-slate-600 text-lg hover:text-blue-600 transition-colors">{detail}</a> ))}</div></div>))}
                  </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}>
                  <h3 className="text-xl font-bold text-black mb-4 mt-12">Follow Us</h3>
                  <div className="flex space-x-2">
                      <a href="#" className="p-2 text-slate-500 hover:text-blue-600 transition-colors"><Facebook /></a>
                      <a href="#" className="p-2 text-slate-500 hover:text-blue-600 transition-colors"><Twitter /></a>
                      <a href="#" className="p-2 text-slate-500 hover:text-blue-600 transition-colors"><Linkedin /></a>
                      <a href="#" className="p-2 text-slate-500 hover:text-blue-600 transition-colors"><Instagram /></a>
                  </div>
              </motion.div>
          </div>
        </div>
      </div>

      {/* --- FINAL REDESIGNED Map & Contact Section (Light Theme) --- */}
      <section className="bg-white border-t border-slate-200 py-24 sm:py-32">
        <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Left Column: Info */}
                <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: 'easeOut' }}>
                    <h2 className="text-5xl font-bold tracking-tighter text-black">Visit Us</h2>
                    <p className="mt-4 text-xl text-slate-600">Our doors are always open for a coffee and a conversation about the future.</p>
                    <div className="mt-12 space-y-6">
                        <div className="flex items-start gap-4">
                            <MapPin className="h-6 w-6 text-blue-600 mt-1"/>
                            <div>
                                <h3 className="text-lg font-bold">Headquarters</h3>
                                <p className="text-slate-600">#8-1-347 to 351, Unit 5, 4th Floor, Shaikpet Road Tolichowki, Hyderabad, Telangana -500008, India</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Mail className="h-6 w-6 text-blue-600 mt-1"/>
                            <div>
                                <h3 className="text-lg font-bold">General Inquiries</h3>
                                <a href="mailto:info@sfontechnologies.com" className="text-slate-600 hover:text-blue-600 transition-colors">info@sfontechnologies.com</a>
                            </div>
                        </div>
                    </div>
                     <a 
                        href="https://www.google.com/maps/place/SFON+TECHNOLOGIES+LLP/@17.404245,78.40939,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcb963e6368d87b:0x5346059c32411e3!8m2!3d17.404245!4d78.4119649!16s%2Fg%2F11h877197h?entry=ttu" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center gap-2 mt-8 font-semibold text-blue-600"
                        data-hover
                      >
                        Get Directions
                      </a>
                </motion.div>

                {/* Right Column: Map */}
                <motion.div 
                    className="h-96 w-full rounded-2xl overflow-hidden border border-slate-200"
                    initial={{ opacity: 0, scale: 0.9 }} 
                    whileInView={{ opacity: 1, scale: 1 }} 
                    viewport={{ once: true }} 
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.1615776716685!2d78.40470297331825!3d17.40403180232911!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb97e803d9d9ad%3A0xa51f9579bc35d196!2sSFON%20Technologies%20LLP!5e0!3m2!1sen!2sin!4v1751952805152!5m2!1sen!2sin"
                        width="100%" 
                        height="100%" 
                        style={{ border: 0, filter: 'grayscale(0.9)' }} // CORRECTED: Subtle grayscale for light theme
                        allowFullScreen 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade"
                        title="SFON Technologies Office Location"
                    ></iframe>
                </motion.div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;