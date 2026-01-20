import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const ScrollDecoration = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax effects - different speeds for depth
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const foodY = useTransform(scrollYProgress, [0, 1], [50, -150]);
  const textY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <div 
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-black"
    >
      {/* Main background with parallax */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(/image1.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black"></div>
      </div>

      {/* Floating food images - decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top left */}
        <motion.div
          className="absolute top-20 left-10 w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80"
          initial={{ opacity: 0, x: -100, rotate: -15 }}
          whileInView={{ opacity: 0.15, x: 0, rotate: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true }}
          style={{ y: foodY }}
        >
          <img src="/food1.png" alt="" className="w-full h-full object-contain blur-sm" />
        </motion.div>

        {/* Top right */}
        <motion.div
          className="absolute top-32 right-10 w-40 h-40 md:w-56 md:h-56 lg:w-72 lg:h-72"
          initial={{ opacity: 0, x: 100, rotate: 15 }}
          whileInView={{ opacity: 0.12, x: 0, rotate: 0 }}
          transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
          style={{ y: foodY }}
        >
          <img src="/food2.png" alt="" className="w-full h-full object-contain blur-sm" />
        </motion.div>

        {/* Bottom left */}
        <motion.div
          className="absolute bottom-40 left-20 w-44 h-44 md:w-60 md:h-60 lg:w-72 lg:h-72"
          initial={{ opacity: 0, y: 100, rotate: -10 }}
          whileInView={{ opacity: 0.1, y: 0, rotate: 0 }}
          transition={{ duration: 1.5, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          style={{ y: foodY }}
        >
          <img src="/food3.png" alt="" className="w-full h-full object-contain blur-sm" />
        </motion.div>

        {/* Bottom right */}
        <motion.div
          className="absolute bottom-32 right-16 w-52 h-52 md:w-64 md:h-64 lg:w-80 lg:h-80"
          initial={{ opacity: 0, y: 100, rotate: 10 }}
          whileInView={{ opacity: 0.13, y: 0, rotate: 0 }}
          transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          style={{ y: foodY }}
        >
          <img src="/food4.png" alt="" className="w-full h-full object-contain blur-sm" />
        </motion.div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-amber-400/30"
            style={{
              width: Math.random() * 4 + 2,
              height: Math.random() * 4 + 2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -150, 0],
              opacity: [0, 0.8, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Content Container */}
      <motion.div 
        className="container mx-auto px-6 lg:px-16 relative z-10 min-h-screen flex items-center justify-center py-20 lg:py-32"
        style={{ y: textY, opacity }}
      >
        <div className="text-center max-w-6xl">
          
          {/* Decorative line top */}
          <motion.div 
            className="flex items-center justify-center mb-12"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent w-20 md:w-32"></div>
            <motion.div 
              className="mx-4 w-2 h-2 bg-amber-400 rounded-full"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent w-20 md:w-32"></div>
          </motion.div>

          {/* Main quote */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif text-white leading-tight mb-8 px-4">
              <motion.span 
                className="inline-block text-amber-400 text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl"
                initial={{ rotate: -20, opacity: 0 }}
                whileInView={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                viewport={{ once: true }}
              >
                "
              </motion.span>
              <span className="inline-block">
                Food tastes better
              </span>
              <br />
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 bg-clip-text text-transparent font-bold">
                  when shared with
                </span>
                {/* Underline effect */}
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 1 }}
                  viewport={{ once: true }}
                />
              </span>
              <br />
              <span className="italic font-light text-amber-50">loved ones</span>
              <motion.span 
                className="inline-block text-amber-400 text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl"
                initial={{ rotate: 20, opacity: 0 }}
                whileInView={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                viewport={{ once: true }}
              >
                "
              </motion.span>
            </h2>
          </motion.div>

          {/* Decorative line bottom */}
          <motion.div 
            className="flex items-center justify-center mt-12"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent w-48 md:w-64"></div>
          </motion.div>

        </div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none"></div>
    </div>
  );
};

export default ScrollDecoration;