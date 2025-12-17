import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import mini_led_clock from '../../assets/mini_LED_ss.jpeg';
import jumbo_led_clock from '../../assets/JUMBO_LEC_ss.jpeg';
import calendar_clock from '../../assets/cal_ss.jpeg';


const products = [
  {
    name: 'Mini LED Clock',
    image: mini_led_clock
  },
  {
    name: 'Jumbo LED Clock',
    image: jumbo_led_clock
  },
  {
    name: 'Calendar Clock',
    image: calendar_clock
  }
];

export function HeroSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % products.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-[70vh] mt-20 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#000100]/50 to-[#000100] z-10" />
          <img
            src={products[currentSlide].image}
            alt={products[currentSlide].name}
            className="w-full h-full object-cover"
          />
          
          <div className="absolute bottom-0 left-0 right-0 z-20 p-8 sm:p-12 lg:p-16">
            <div className="max-w-7xl mx-auto">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-4xl sm:text-5xl lg:text-6xl text-[#F5F5F5] mb-4"
              >
                Premium LED Clock Solutions
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-xl sm:text-2xl text-[#B6B6B4]"
              >
                Trusted by Banks, Offices & Corporations Nationwide
              </motion.p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
        {products.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-[#B6B6B4] w-8'
                : 'bg-[#B6B6B4]/30 hover:bg-[#B6B6B4]/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
