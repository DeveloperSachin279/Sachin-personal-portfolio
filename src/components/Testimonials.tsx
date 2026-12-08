import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { ChevronLeft, ChevronRight, Quote, Star, MessageSquare } from 'lucide-react';
import { TiltCard } from './ui/TiltCard';

export function Testimonials() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Creative Director',
      company: 'Creative Studio',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      text: 'Sachin created an extraordinary portfolio website for our agency. His attention to detail, typography, and micro-interactions exceeded our expectations. It is blazingly fast and works flawlessly on every mobile device.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Founder & Tech Lead',
      company: 'NextGen Ventures',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      text: 'Working with Sachin was effortless. He has a rare blend of clean code engineering and sharp design sensibility. Delivered ahead of schedule, with perfect responsiveness across all mobile resolutions.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Freelance Designer & Strategist',
      company: 'Studio Form',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      text: 'I highly recommend Sachin to anyone looking for a modern, conversion-focused website. He transformed my ideas into clean, animated, and performant web interfaces. Absolutely top tier!',
      rating: 5,
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextTestimonial, 6000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 50) nextTestimonial();
    else if (diff < -50) prevTestimonial();
    touchStartX.current = null;
    setIsPaused(false);
  };

  const handleScrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) {
      const offset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="testimonials" aria-label="Client Feedback" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative bg-[#070709] overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold mb-2 block">
            Client Words
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight mb-4">
            Testimonials & Trust
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto rounded-full mb-4" />
          <p className="text-zinc-400 max-w-xl mx-auto text-sm sm:text-base">
            What clients and collaborators say about partnering with me and Auraforge.
          </p>
        </motion.div>

        {/* 3D Testimonial Slide with Touch Swipe */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <TiltCard maxTilt={6}>
            <div className="glass-panel rounded-3xl p-6 sm:p-10 md:p-12 border border-white/10 relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <Star key={i} className="text-amber-400 fill-amber-400" size={17} />
                      ))}
                    </div>
                    <Quote className="text-amber-500/20" size={38} />
                  </div>

                  <blockquote className="text-base sm:text-lg md:text-xl text-zinc-200 mb-8 leading-relaxed font-normal">
                    "{testimonials[currentIndex].text}"
                  </blockquote>

                  <div className="flex items-center gap-4 pt-4 border-t border-white/[0.08]">
                    <img
                      src={testimonials[currentIndex].image}
                      alt={`${testimonials[currentIndex].name} review`}
                      className="w-12 h-12 rounded-full object-cover border-2 border-amber-500/30"
                      loading="lazy"
                    />
                    <div>
                      <h4 className="font-display font-bold text-white text-base">
                        {testimonials[currentIndex].name}
                      </h4>
                      <p className="text-xs text-zinc-400">
                        {testimonials[currentIndex].role} · <span className="text-amber-400 font-medium">{testimonials[currentIndex].company}</span>
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </TiltCard>

          {/* Controls */}
          <div className="flex items-center justify-between sm:justify-center gap-4 mt-8 px-2">
            <button
              type="button"
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
              className="p-3 bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white hover:border-amber-500/50 rounded-full transition-all cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2 items-center" role="tablist" aria-label="Testimonial slides">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  role="tab"
                  aria-selected={index === currentIndex}
                  aria-label={`Go to slide ${index + 1}`}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    index === currentIndex ? 'bg-amber-400 w-8' : 'bg-zinc-800 w-2 hover:bg-zinc-700'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextTestimonial}
              aria-label="Next testimonial"
              className="p-3 bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white hover:border-amber-500/50 rounded-full transition-all cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12 sm:mt-16"
        >
          <button
            type="button"
            onClick={handleScrollToContact}
            className="inline-flex items-center gap-2 px-8 py-4 bg-zinc-900 border border-white/15 text-white hover:border-amber-500/50 hover:bg-zinc-800 rounded-full transition-all shadow-xl font-display font-semibold text-sm sm:text-base cursor-pointer"
          >
            <MessageSquare size={17} className="text-amber-400" />
            <span>Ready to create something amazing? Let's connect!</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
