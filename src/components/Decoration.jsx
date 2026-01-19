import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const ScrollDecoration = () => {
  const containerRef = useRef(null);
  const [quoteIndex, setQuoteIndex] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Text moves up when scrolling
  const textY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  
  const quotes = [
    "Food tastes better when shared with loved ones",
   
  ];

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const index = Math.floor(latest * quotes.length);
      setQuoteIndex(Math.min(index, quotes.length - 1));
    });
    return () => unsubscribe();
  }, [scrollYProgress, quotes.length]);

  return (
    <div 
      ref={containerRef}
      className="relative h-[50vh] overflow-hidden"
      style={{
        backgroundImage: 'url(/image1.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Dark overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content Container */}
      <div className="container mx-auto px-6 lg:px-12 relative z-10 h-full flex items-center">
        <div className="flex items-center justify-between gap-8 w-full">
          
          {/* Text - moves up on scroll */}
          <div className="flex-1 overflow-hidden">
            <motion.div style={{ y: textY }}>
              <h2 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-yellow-400 leading-tight">
                {quotes[quoteIndex]}
              </h2>
            </motion.div>
          </div>

          {/* Rotating Logo - Right Side, always rotating */}
          <div className="flex-shrink-0">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              className="relative"
            >
              {/* Outer glow */}
              <motion.div
                className="absolute inset-0 rounded-full bg-yellow-400/20 blur-2xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              {/* Logo */}
              <img 
                src="/logo.png" 
                alt="Shine Restaurant Logo" 
                className="w-48 h-48 lg:w-64 lg:h-64 object-contain relative z-10"
              />
            </motion.div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default ScrollDecoration;