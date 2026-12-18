import { motion } from 'framer-motion';
import newLogo from './image.png';
import React from 'react';

export const AnimatedScaleBox = () => {
  return (
    <div className="relative w-full h-full pb-8 pr-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="aspect-[4/5] relative bg-ink shadow-elegant overflow-hidden border border-gold/20 group"
      >
        {/* Subtle Background Glow */}
        <motion.div
          className="absolute inset-0 z-0 opacity-30 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(201,162,74,0.3) 0%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Inner Border */}
        <div className="absolute inset-4 border border-gold/30 z-10 transition-colors duration-700 group-hover:border-gold/60 pointer-events-none" />

        {/* The Logo with simple float animation */}
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <img 
              src={newLogo}
              alt="Firm Logo"
              className="w-full h-full p-10 object-contain drop-shadow-[0_0_15px_rgba(201,162,74,0.2)] transition-all duration-700 group-hover:drop-shadow-[0_0_25px_rgba(201,162,74,0.5)] group-hover:scale-105" 
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Vision badge */}
      <motion.div 
        className="absolute bottom-0 right-0 bg-gold text-ink p-7 font-serif z-30 shadow-elegant"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="text-xl italic font-bold leading-tight">Envisioned in</div>
        <div className="font-display text-2xl font-bold tracking-widest mt-1">1991</div>
      </motion.div>
    </div>
  );
};
