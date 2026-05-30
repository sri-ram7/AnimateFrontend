"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { products } from "@/data/products";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import ProductTextOverlays from "@/components/ProductTextOverlays";
import { ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";

export default function Page() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const product = products[currentIndex];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };
  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <main className="min-h-screen relative bg-black text-white selection:bg-orange-500 selection:text-white">
      
      {/* Background set by document styles but we can also use fixed div */}
      <div 
        className="fixed inset-0 transition-all duration-1000 ease-in-out -z-20"
        style={{ background: product.gradient }}
      />
      
      {/* Fixed UI - Arrows & Bottom Pill */}
      <div className="fixed inset-0 pointer-events-none z-50">
        <div className="absolute top-1/2 left-4 md:left-8 -translate-y-1/2 pointer-events-auto">
           <button onClick={handlePrev} className="bg-white/10 hover:bg-white/20 hover:scale-110 backdrop-blur-md p-4 rounded-full transition-all text-white shadow-xl border border-white/10">
              <ChevronLeft size={32} />
           </button>
        </div>
        <div className="absolute top-1/2 right-4 md:right-8 -translate-y-1/2 pointer-events-auto">
           <button onClick={handleNext} className="bg-white/10 hover:bg-white/20 hover:scale-110 backdrop-blur-md p-4 rounded-full transition-all text-white shadow-xl border border-white/10">
              <ChevronRight size={32} />
           </button>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-auto bg-black/60 backdrop-blur-2xl border border-white/10 rounded-full px-6 py-4 flex gap-6 md:gap-12 shadow-2xl">
          {products.map((p, i) => (
             <button 
                key={p.id} 
                onClick={() => setCurrentIndex(i)}
                className={`text-sm md:text-lg transition-colors whitespace-nowrap ${i === currentIndex ? 'text-white font-bold' : 'text-white/50 hover:text-white/80'}`}
             >
               {p.name.split(' ')[1] || p.name}
             </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
           key={product.id}
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           transition={{ duration: 0.8, ease: "easeInOut" }}
           className="w-full relative"
        >
           {/* Section 1: The Scrollytelling Engine */}
           <div ref={containerRef} className="relative h-[500vh] z-0">
              <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
                 <ProductBottleScroll product={product} scrollYProgress={scrollYProgress} />
                 <ProductTextOverlays product={product} scrollYProgress={scrollYProgress} />
              </div>
           </div>

           {/* Post-Scroll Features & Details Section */}
           <div className="relative z-10 bg-black/70 backdrop-blur-3xl border-t border-white/10 pt-32 pb-32 w-full px-6 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
              <div className="max-w-6xl mx-auto space-y-40">
                 
                 {/* Product Details Section Component */}
                 <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
                 >
                    <div>
                       <h3 className="text-4xl md:text-6xl font-bold mb-8">
                          {product.detailsSection.title}
                       </h3>
                       <p className="text-xl md:text-2xl text-white/70 leading-relaxed font-light">
                          {product.detailsSection.description}
                       </p>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-[3rem] p-12 aspect-square flex flex-col justify-center items-center relative overflow-hidden shadow-2xl">
                       <span className="text-white/5 text-[15rem] font-bold absolute -right-12 -bottom-16 leading-none">100</span>
                       <ul className="space-y-6 w-full relative z-10">
                          {product.stats.map(stat => (
                             <li key={stat.label} className="flex justify-between items-center text-3xl border-b border-white/10 pb-6">
                               <span className="text-white/60">{stat.label}</span>
                               <span className="font-bold text-white tracking-tight">{stat.val}</span>
                             </li>
                          ))}
                       </ul>
                    </div>
                 </motion.div>

                 {/* Freshness Section */}
                 <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
                 >
                    <div className="order-2 md:order-1 bg-white/5 border border-white/10 rounded-[3rem] p-12 aspect-square flex flex-col justify-center items-center shadow-2xl">
                       <ul className="space-y-8 w-full">
                          {product.features.map(feature => (
                             <li key={feature} className="flex items-center gap-6 text-2xl md:text-3xl font-medium">
                               <CheckCircle2 className="w-10 h-10 text-orange-400" />
                               <span className="text-white/90">{feature}</span>
                             </li>
                          ))}
                       </ul>
                    </div>
                    <div className="order-1 md:order-2">
                       <h3 className="text-4xl md:text-6xl font-bold mb-8">
                          {product.freshnessSection.title}
                       </h3>
                       <p className="text-xl md:text-2xl text-white/70 leading-relaxed font-light">
                          {product.freshnessSection.description}
                       </p>
                    </div>
                 </motion.div>

                 {/* Commerce / BuyNow */}
                 <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative overflow-hidden rounded-[4rem] p-12 md:p-24 text-center shadow-2xl"
                    style={{ background: `linear-gradient(135deg, ${product.themeColor}20 0%, #000000 100%)` }}
                 >
                    <div className="absolute inset-0 border border-white/10 rounded-[4rem]" />
                    
                    <h2 className="text-5xl md:text-8xl font-bold mb-8 tracking-tight">Ready for {product.name.split(' ')[1] || product.name}?</h2>
                    <div className="text-7xl md:text-9xl font-bold mb-4 bg-clip-text text-transparent" style={{ backgroundImage: product.gradient }}>
                       {product.buyNowSection.price}
                    </div>
                    <div className="text-2xl text-white/60 mb-16 font-light">{product.buyNowSection.unit}</div>
                    
                    <div className="flex flex-wrap justify-center gap-4 mb-16">
                       {product.buyNowSection.processingParams.map(param => (
                          <span key={param} className="px-8 py-3 bg-white/10 rounded-full text-lg border border-white/20 backdrop-blur-md">
                             {param}
                          </span>
                       ))}
                    </div>
                    
                    <button className="bg-white text-black text-2xl md:text-3xl font-bold py-8 px-20 rounded-full hover:scale-105 transition-all duration-300 shadow-[0_0_50px_rgba(255,165,0,0.3)] hover:shadow-[0_0_80px_rgba(255,165,0,0.6)]">
                       Add to Cart
                    </button>
                    
                    <div className="mt-16 text-lg text-white/50 space-y-4 font-light">
                       <p>🚚 {product.buyNowSection.deliveryPromise}</p>
                       <p>✨ {product.buyNowSection.returnPolicy}</p>
                    </div>
                 </motion.div>
                 
              </div>
              
              {/* Next Flavor Button */}
              <div className="mt-32 w-full flex justify-center pb-16">
                 <button 
                   onClick={handleNext} 
                   className="w-full max-w-5xl bg-white/5 hover:bg-white/10 transition-all duration-500 border border-white/10 rounded-[4rem] p-16 text-center group cursor-pointer hover:shadow-2xl"
                 >
                   <span className="text-white/50 text-2xl font-bold tracking-[0.3em] uppercase mb-6 block">Next Flavor</span>
                   <span className="text-5xl md:text-8xl font-bold flex items-center justify-center gap-8 group-hover:gap-12 transition-all duration-500">
                     {products[(currentIndex + 1) % products.length].name} <ChevronRight className="w-16 h-16 md:w-24 md:h-24 opacity-50 group-hover:opacity-100" />
                   </span>
                 </button>
              </div>
           </div>
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
