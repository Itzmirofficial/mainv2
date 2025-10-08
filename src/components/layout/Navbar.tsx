import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import sfonLogo from '../../assets/1n11.png';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Products', path: '/products'},
  { name: 'Services', path: '/services' },
  { name: 'Contact', path: '/contact' },
];

// --- Magnetic Wrapper Component ---
const Magnetic = ({ children }) => {
    const ref = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e) => {
        const { clientX, clientY } = e;
        const { height, width, left, top } = ref.current.getBoundingClientRect();
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);
        setPosition({ x: middleX * 0.1, y: middleY * 0.1 });
    };

    const reset = () => {
        setPosition({ x: 0, y: 0 });
    };

    const { x, y } = position;
    return (
        <motion.div
            style={{ position: 'relative' }}
            ref={ref}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            animate={{ x, y }}
            transition={{ type: 'spring', stiffness: 350, damping: 5, mass: 0.5 }}
        >
            {children}
        </motion.div>
    );
};

// --- Custom Animated Hamburger Icon ---
const AnimatedHamburgerIcon = ({ isOpen, toggle }) => {
    const topVariants = { open: { rotate: 45, y: 7 }, closed: { rotate: 0, y: 0 } };
    const centerVariants = { open: { opacity: 0 }, closed: { opacity: 1 } };
    const bottomVariants = { open: { rotate: -45, y: -7 }, closed: { rotate: 0, y: 0 } };

    return (
        <button onClick={toggle} className="lg:hidden p-2 text-black focus:outline-none z-[100]">
            <motion.div className="w-6 h-6 relative" animate={isOpen ? "open" : "closed"} initial={false}>
                <motion.span variants={topVariants} className="block absolute h-0.5 w-full bg-current transform transition-transform duration-300 ease-in-out" style={{ top: '20%' }} />
                <motion.span variants={centerVariants} className="block absolute h-0.5 w-full bg-current transform transition-opacity duration-300 ease-in-out" style={{ top: '50%', marginTop: '-1px' }} />
                <motion.span variants={bottomVariants} className="block absolute h-0.5 w-full bg-current transform transition-transform duration-300 ease-in-out" style={{ bottom: '20%' }} />
            </motion.div>
        </button>
    );
};


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${ scrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm' : 'bg-transparent' }`}
    >
      <div className="container mx-auto px-4">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-16' : 'h-24'}`}>
          
          <Magnetic>
            <Link to="/" className="flex items-center gap-3">
              <img src={sfonLogo} alt="SFON Technologies Logo" className="h-8 w-auto" />
              {/* CORRECTED LINE: Removed 'hidden sm:block' */}
              <span className="text-xl font-bold text-black">SFON Technologies LLP</span>
            </Link>
          </Magnetic>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Magnetic key={link.name}>
                    <Link to={link.path} className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${ isActive ? 'bg-black text-white' : 'text-slate-700 hover:text-black'}`}>
                      {link.name}
                    </Link>
                </Magnetic>
              );
            })}
            <div className="ml-4">
              <Magnetic>
                <Link to="/contact" className="px-5 py-2 text-sm font-semibold text-white bg-black rounded-full hover:bg-gray-800 transition-colors">
                    Get Started
                </Link>
              </Magnetic>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <AnimatedHamburgerIcon isOpen={isOpen} toggle={() => setIsOpen(!isOpen)} />
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-white z-[99] lg:hidden"
          >
            <motion.nav 
              className="flex flex-col items-center justify-center h-full gap-8"
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              initial="hidden"
              animate="visible"
            >
              {navLinks.map((link) => (
                <div key={link.name} className="overflow-hidden">
                    <motion.div variants={{ hidden: { y: '100%' }, visible: { y: '0%', transition: { duration: 0.5, ease: 'easeOut' }}}}>
                      <Link to={link.path} className={`text-4xl font-semibold ${location.pathname === link.path ? 'text-blue-600' : 'text-black'}`}>
                        {link.name}
                      </Link>
                    </motion.div>
                </div>
              ))}
               <div className="overflow-hidden mt-8">
                  <motion.div variants={{ hidden: { y: '100%' }, visible: { y: '0%', transition: { duration: 0.5, ease: 'easeOut', delay: 0.4 }}}}>
                    <Link to="/contact" className="px-8 py-4 text-lg font-semibold text-white bg-black rounded-full">
                        Get Started
                    </Link>
                  </motion.div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;