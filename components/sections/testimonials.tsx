'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Star, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
  {
    name: 'Priya Sharma',
    business: 'ShopVibe',
    quote: 'Agency transformed our online store completely. Our sales tripled within three months of launch. Their team understood our vision perfectly and delivered beyond expectations.',
    rating: 5,
    role: 'CEO, ShopVibe',
  },
  {
    name: 'Rajesh Kumar',
    business: 'MediCare Health',
    quote: 'The patient portal they built for us is incredible. Appointment bookings are up 200% and patient satisfaction scores have never been higher. Truly professional work.',
    rating: 5,
    role: 'Director, MediCare Health',
  },
  {
    name: 'Ananya Patel',
    business: 'GreenLeaf',
    quote: 'Working with Agency was a dream. They captured our brand essence perfectly and built a website that truly reflects our values. Highly recommended for any business.',
    rating: 5,
    role: 'Founder, GreenLeaf',
  },
  {
    name: 'Vikram Singh',
    business: 'TechFlow',
    quote: 'From the initial consultation to the final launch, Agency was professional, responsive, and creative. Our B2B platform has never performed better. 10/10 experience.',
    rating: 5,
    role: 'CTO, TechFlow',
  },
  {
    name: 'Neha Gupta',
    business: 'Bloom Cosmetics',
    quote: 'Our e-commerce site is beautiful and fast. Agency optimized everything for mobile and our mobile conversion rate doubled. The team is incredibly talented.',
    rating: 4,
    role: 'Marketing Head, Bloom Cosmetics',
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const next = () => {
    setDirection(1);
    setCurrent((c) => (c + 1) % testimonials.length);
  };
  
  const prev = () => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  };

  const select = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
    }),
  };

  return (
    <section className="py-28 relative overflow-hidden bg-slate-50 dark:bg-[#060814]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-purple-500/5 blur-[120px]" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full bg-indigo-500/5 blur-[120px]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.95 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-bold tracking-wider uppercase px-4 py-1.5 rounded-full mb-4"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Client Reviews
          </motion.div>
          <h2 className="font-heading text-4xl md:text-5xl font-black text-navy dark:text-white mb-6">
            Loved by <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-light to-cyan-400">Growing Businesses</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            See how we help founders, directors, and marketers build beautiful experiences that convert.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative px-4">
          <div className="relative min-h-[360px] md:min-h-[300px] flex items-stretch">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="w-full flex"
              >
                <Card className="w-full border border-slate-200/60 dark:border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.06)] bg-white dark:bg-white/5 backdrop-blur-md rounded-2xl flex flex-col justify-between overflow-hidden">
                  <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-purple to-indigo-600" />
                  <CardContent className="p-8 md:p-12 relative flex flex-col justify-between h-full">
                    <div>
                      <div className="flex mb-6 space-x-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-5 w-5 ${
                              i < testimonials[current].rating 
                                ? 'fill-amber-400 text-amber-400 filter drop-shadow-[0_0_4px_rgba(251,191,36,0.3)]' 
                                : 'text-slate-300 dark:text-slate-600'
                            }`} 
                          />
                        ))}
                      </div>
                      <blockquote className="text-lg md:text-xl font-medium text-slate-700 dark:text-slate-200 mb-8 leading-relaxed italic">
                        &ldquo;{testimonials[current].quote}&rdquo;
                      </blockquote>
                    </div>
                    
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple to-indigo-600 flex items-center justify-center text-white font-extrabold text-lg shadow-md shadow-purple/20">
                        {testimonials[current].name.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className="font-bold text-navy dark:text-white text-base md:text-lg">
                          {testimonials[current].name}
                        </div>
                        <div className="text-sm font-semibold text-slate-400 dark:text-slate-400">
                          {testimonials[current].role}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between mt-10 gap-6">
            {/* Dots navigation */}
            <div className="flex items-center space-x-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => select(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === current
                      ? 'bg-purple w-8'
                      : 'bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Buttons navigation */}
            <div className="flex items-center space-x-3">
              <button
                onClick={prev}
                className="p-3 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10 transition-all shadow-sm hover:scale-105 active:scale-95"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5 text-slate-600 dark:text-slate-300" />
              </button>
              <button
                onClick={next}
                className="p-3 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10 transition-all shadow-sm hover:scale-105 active:scale-95"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5 text-slate-600 dark:text-slate-300" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}