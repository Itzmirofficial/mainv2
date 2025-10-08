import React, { useState, useRef, useEffect } from 'react';
import { ShoppingBag, Heart, ArrowRight, UserCheck, Shield, Layers } from 'lucide-react';

// --- Data for the page ---
const products = [
    {
        to: "/products/tia-erp",
        badge: "Business & Retail",
        title: "TIA.ERP 25",
        description: "A high-performance enterprise solution for demanding retail environments, proven to deliver major reductions in cost and complexity.",
        icon: ShoppingBag,
        accentColor: "#3b82f6"
    },
    {
        to: "/products/hospital-tool",
        badge: "Healthcare Management",
        title: "Aristotle Medics",
        description: "A comprehensive digital tool to manage a hospital's vital assets. Streamline workflows, improve patient care, and ensure data security.",
        icon: Heart,
        accentColor: "#ec4899"
    }
];

const philosophyPillars = [
    { icon: <UserCheck />, title: "User-Centric Design", description: "Every product is crafted around the user, ensuring intuitive interfaces and meaningful experiences." },
    { icon: <Shield />, title: "Secure by Design", description: "Security isn't an afterthought; it's foundational to our architecture and development process." },
    { icon: <Layers />, title: "Built to Scale", description: "We engineer robust, scalable systems that grow with your business and adapt to future demands." }
];



// --- ENHANCED 3D Product Card Component ---
const ProductCard = ({ product }) => {
  const ref = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const Icon = product.icon;

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xPct = x / rect.width - 0.5;
    const yPct = y / rect.height - 0.5;
    setRotate({ x: yPct * -14, y: xPct * 14 });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-full opacity-0 animate-[fadeInUp_0.7s_ease-out_forwards]"
      style={{ perspective: '1000px' }}
    >
      <div
        style={{ 
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`, 
          transformStyle: 'preserve-3d',
          transition: 'transform 0.1s ease-out'
        }}
        className="relative w-full h-[400px] rounded-3xl border border-slate-200 bg-white shadow-lg"
      >
        {/* Text content */}
        <div style={{ transform: 'translateZ(40px)' }} className="absolute inset-0 p-8 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: product.accentColor + '1A', color: product.accentColor }}>
                  <Icon size={20} />
              </div>
              <p className="font-semibold" style={{ color: product.accentColor }}>{product.badge}</p>
          </div>
          <h2 className="mb-2 text-3xl font-bold text-slate-900">{product.title}</h2>
          <p className="text-slate-500 mb-6">{product.description}</p>
          <a href={product.to} className="group flex items-center font-semibold text-slate-800">
            Learn More <ArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </div>
  );
};

// --- Main Products Page ---
const ProductsPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900">
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
      
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-5 py-24 lg:py-32">

          {/* LEFT/STATIC PANE */}
          <div className="lg:col-span-2 lg:sticky lg:top-24 opacity-0 animate-[fadeInLeft_0.8s_ease-out_forwards]">
            <h1 className="text-6xl font-black tracking-tighter md:text-8xl">Core Products.</h1>
            <p className="mt-4 max-w-md text-xl text-slate-500">Engineered from the ground up for unparalleled performance, scalability, and reliability.</p>
          </div>

          {/* RIGHT/SCROLLING PANE */}
          <div className="lg:col-span-3 space-y-24">
            
            {/* Product Philosophy Section */}
            <div className="opacity-0 animate-[fadeInUp_0.7s_ease-out_0.2s_forwards]">
                <h2 className="text-3xl font-bold mb-8">Our Product Philosophy</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {philosophyPillars.map(pillar => (
                        <div key={pillar.title} className="p-6 bg-white rounded-2xl border border-slate-200 hover:shadow-lg transition-shadow duration-300">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-blue-600 mb-4">{pillar.icon}</div>
                            <h3 className="font-bold mb-2">{pillar.title}</h3>
                            <p className="text-sm text-slate-500">{pillar.description}</p>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Main Product Showcase */}
            <div className="space-y-16">
                {products.map((product, index) => ( 
                  <div key={product.title} style={{ animationDelay: `${0.4 + index * 0.2}s` }}>
                    <ProductCard product={product} />
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;