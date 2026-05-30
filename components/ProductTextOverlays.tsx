"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { Product } from "@/data/products";

export default function ProductTextOverlays({
  product,
  scrollYProgress
}: {
  product: Product;
  scrollYProgress: MotionValue<number>;
}) {
  // Fade in and out sections based on scroll progress
  
  // Section 1: 0 - 0.2
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2, 0.25], [1, 1, 0, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.1, 0.2, 0.25], [0, 0, -50, -50]);

  // Section 2: 0.25 - 0.5
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [50, 0, 0, -50]);

  // Section 3: 0.5 - 0.75
  const opacity3 = useTransform(scrollYProgress, [0.45, 0.55, 0.65, 0.75], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.45, 0.55, 0.65, 0.75], [50, 0, 0, -50]);

  // Section 4: 0.75 - 1.0
  const opacity4 = useTransform(scrollYProgress, [0.7, 0.8, 1.0], [0, 1, 1]);
  const y4 = useTransform(scrollYProgress, [0.7, 0.8, 1.0], [50, 0, 0]);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none flex flex-col justify-center items-center z-10">
      
      <motion.div style={{ opacity: opacity1, y: y1 }} className="absolute text-center px-4 w-full drop-shadow-2xl">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-4">{product.section1.title}</h1>
        <p className="text-2xl md:text-4xl text-white/90 font-medium">{product.section1.subtitle}</p>
      </motion.div>

      <motion.div style={{ opacity: opacity2, y: y2 }} className="absolute text-center max-w-4xl px-4 w-full drop-shadow-2xl">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">{product.section2.title}</h2>
        <p className="text-xl md:text-3xl text-white/90 font-medium">{product.section2.subtitle}</p>
      </motion.div>

      <motion.div style={{ opacity: opacity3, y: y3 }} className="absolute text-center max-w-4xl px-4 w-full drop-shadow-2xl">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">{product.section3.title}</h2>
        <p className="text-xl md:text-3xl text-white/90 font-medium">{product.section3.subtitle}</p>
      </motion.div>

      <motion.div style={{ opacity: opacity4, y: y4 }} className="absolute text-center px-4 w-full drop-shadow-2xl">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">{product.section4.title}</h2>
        {/* Subtitle is empty in data, but handled if present */}
        {product.section4.subtitle && <p className="text-xl md:text-3xl text-white/90 font-medium">{product.section4.subtitle}</p>}
      </motion.div>

    </div>
  );
}
