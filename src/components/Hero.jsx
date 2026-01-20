import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';

const Hero = () => {
  const [currentVideo, setCurrentVideo] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const videoRefs = useRef([]);
  const containerRefs = useRef([]);
  const videos = ['/video1.mp4', '/video2.mp4', '/video3.mp4'];

  // Preload all videos on component mount
  useEffect(() => {
    videos.forEach((src, index) => {
      const video = document.createElement('video');
      video.src = src;
      video.preload = 'auto';
      video.muted = true;
      video.playsInline = true;
      video.className = 'w-full h-full object-cover';
      videoRefs.current[index] = video;
    });

    // Start playing the first video once it's loaded
    const firstVideo = videoRefs.current[0];
    if (firstVideo) {
      firstVideo.addEventListener('canplaythrough', () => {
        setIsLoading(false);
        firstVideo.play().catch(err => console.log('Autoplay prevented:', err));
      }, { once: true });
    }
  }, []);

  // Handle video transitions
  useEffect(() => {
    const currentVid = videoRefs.current[currentVideo];
    if (!currentVid) return;

    const handleVideoEnd = () => {
      const nextIndex = (currentVideo + 1) % videos.length;
      const nextVideo = videoRefs.current[nextIndex];
      
      // Preload next video if not already loaded
      if (nextVideo && nextVideo.readyState < 3) {
        nextVideo.load();
      }
      
      setCurrentVideo(nextIndex);
    };

    currentVid.addEventListener('ended', handleVideoEnd);
    return () => currentVid.removeEventListener('ended', handleVideoEnd);
  }, [currentVideo, videos.length]);

  // Play current video and append to DOM
  useEffect(() => {
    const video = videoRefs.current[currentVideo];
    const container = containerRefs.current[currentVideo];
    
    if (video && container) {
      // Clear container and append video
      container.innerHTML = '';
      container.appendChild(video);
      
      if (video.readyState >= 3) {
        video.currentTime = 0;
        video.play().catch(err => console.log('Play error:', err));
      } else {
        video.addEventListener('canplaythrough', () => {
          video.play().catch(err => console.log('Play error:', err));
        }, { once: true });
      }
    }
  }, [currentVideo]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 50 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="relative h-screen overflow-hidden bg-black">
      
      {/* Loading State */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black z-20">
          <div className="text-center">
            <img 
              src="/logo.png" 
              alt="Loading..." 
              className="w-24 h-24 mx-auto mb-4 animate-pulse"
            />
            <p className="text-orange-400 text-sm">Loading experience...</p>
          </div>
        </div>
      )}

      {/* Video Containers - All preloaded */}
      <div className="absolute inset-0">
        {videos.map((src, index) => (
          <div
            key={src}
            ref={(el) => containerRefs.current[index] = el}
            className="absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: currentVideo === index ? 1 : 0,
              pointerEvents: currentVideo === index ? 'auto' : 'none',
            }}
          >
            {/* Video will be inserted here by useEffect */}
          </div>
        ))}
        
        {/* Black Gradient Overlay on Right Side */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/40 to-black/70 lg:from-transparent lg:via-black/50 lg:to-black/80 pointer-events-none"></div>
      </div>

      {/* Content on Top */}
      <div className="relative h-full flex items-center z-10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-10">
            
            {/* Empty Left Side */}
            <div className="hidden lg:block"></div>

            {/* Right Side - Content */}
            <motion.div 
              className="text-center lg:text-left space-y-4 lg:space-y-5 flex flex-col justify-center"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              
              {/* Logo */}
              <motion.div
                variants={itemVariants}
                className="flex justify-center lg:justify-start"
              >
                <img 
                  src="/logo.png" 
                  alt="Shine Restaurant Logo" 
                  className="w-20 h-20 lg:w-24 lg:h-24 object-contain"
                />
              </motion.div>

              {/* Since Badge */}
              <motion.div
                variants={itemVariants}
                className="inline-block"
              >
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="h-px w-6 bg-orange-400"></div>
                  <p className="text-xs uppercase tracking-widest text-orange-400 font-semibold">
                    Since 1969
                  </p>
                  <div className="h-px w-6 bg-orange-400"></div>
                </div>
              </motion.div>

              {/* Main Heading */}
              <motion.h1
                variants={itemVariants}
                className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-tight text-white drop-shadow-lg"
              >
                {"Shine Restaurant".split("").map((char, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.8 + index * 0.05,
                      ease: "easeOut"
                    }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={itemVariants}
                className="text-xl lg:text-2xl text-orange-200 font-light drop-shadow-md"
              >
                Authentic Kerala Cuisine
              </motion.p>

              {/* Description */}
              <motion.p
                variants={itemVariants}
                className="text-base text-gray-100 max-w-lg mx-auto lg:mx-0 leading-relaxed drop-shadow-md"
              >
                Experience the rich flavors of traditional Kerala dishes, crafted with love and served with passion in the heart of Poonoor.
              </motion.p>

              {/* Buttons */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-2"
              >
                <a
                  href="/menu"
                  className="bg-orange-600 text-white px-8 py-3 rounded hover:bg-orange-700 transition-all duration-300 font-medium shadow-lg hover:shadow-xl inline-block text-center text-sm relative overflow-hidden group"
                >
                  <span className="relative z-10">View Menu</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-orange-700 to-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                </a>
                <a
                  href="tel:+917510121060"
                  className="border-2 border-orange-400 text-orange-400 px-8 py-3 rounded hover:bg-orange-400 hover:text-white transition-all duration-300 font-medium inline-block text-center text-sm backdrop-blur-sm relative overflow-hidden group"
                >
                  <span className="relative z-10 transition-transform duration-300 group-hover:scale-110 inline-block">Call Now</span>
                  <span className="absolute inset-0 bg-orange-400 transform scale-0 group-hover:scale-100 transition-transform duration-300 rounded"></span>
                </a>
              </motion.div>

            </motion.div>

          </div>
        </div>
      </div>

      {/* Video Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
        {videos.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentVideo(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentVideo === index 
                ? 'bg-orange-400 w-8' 
                : 'bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to video ${index + 1}`}
          />
        ))}
      </div>

    </div>
  );
};

export default Hero;