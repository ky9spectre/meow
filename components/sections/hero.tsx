'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Users, Star, Calendar } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#0a0d26] py-24 md:py-32 lg:py-40">
      {/* Dynamic Ambient Background Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#141736_1px,transparent_1px),linear-gradient(to_bottom,#141736_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" aria-hidden="true" />
      
      {/* Glowing Mesh Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-br from-purple-600/30 to-indigo-600/30 blur-[120px] animate-pulse" style={{ animationDuration: '8s' }} aria-hidden="true" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-tr from-blue-600/20 to-purple-600/20 blur-[140px] animate-pulse" style={{ animationDuration: '12s' }} aria-hidden="true" />
      <div className="absolute top-[30%] left-[40%] w-[300px] h-[300px] rounded-full bg-pink-500/10 blur-[90px]" aria-hidden="true" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple/10 to-indigo-500/10 border border-purple-500/30 backdrop-blur-md rounded-full px-5 py-2.5 mb-8 shadow-[0_0_15px_rgba(139,92,246,0.15)]"
          >
            <Sparkles className="h-4 w-4 text-purple-light animate-spin-slow" />
            <span className="text-xs sm:text-sm font-semibold tracking-wide uppercase bg-clip-text text-transparent bg-gradient-to-r from-purple-light to-pink-300">
              Award-Winning Web Design Agency
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] mb-8 tracking-tight"
          >
            We Build Websites That <br className="hidden md:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-light via-indigo-300 to-cyan-300 drop-shadow-[0_2px_10px_rgba(167,139,250,0.2)]">
              Grow Your Business
            </span>
          </motion.h1>

          {/* Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            From concept to launch, we craft stunning, high-performance websites that drive real results. 
            Strategic design meets clean code to accelerate your business growth.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-20"
          >
            <Link href="/contact">
              <Button size="xl" className="relative group overflow-hidden rounded-full bg-gradient-to-r from-purple to-indigo-600 hover:from-purple-dark hover:to-indigo-700 text-white font-bold px-8 shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all duration-300 hover:scale-[1.03]">
                <span className="relative z-10 flex items-center gap-2">
                  Start Your Project
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
                </span>
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button variant="outline" size="xl" className="rounded-full border-slate-700 bg-white/5 text-white hover:bg-white/10 hover:border-slate-500 font-semibold px-8 backdrop-blur-sm transition-all duration-300 hover:scale-[1.03]">
                View Our Work
              </Button>
            </Link>
          </motion.div>

          {/* Floating Frosted Glass Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {[
              { label: 'Projects Delivered', value: '150+', icon: Sparkles, color: 'text-yellow-400' },
              { label: 'Happy Clients', value: '98%', icon: Users, color: 'text-cyan-400' },
              { label: 'Avg. Rating', value: '4.9/5', icon: Star, color: 'text-pink-400' },
              { label: 'Years Experience', value: '8+', icon: Calendar, color: 'text-purple-light' },
            ].map((stat) => (
              <div 
                key={stat.label} 
                className="relative group overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 shadow-[0_4px_30px_rgba(0,0,0,0.2)]"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-full -mr-6 -mt-6 transition-all group-hover:scale-110" />
                <div className="flex items-center justify-between mb-4">
                  <stat.icon className={`h-6 w-6 ${stat.color} filter drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]`} />
                </div>
                <div className="text-3xl font-black text-white tracking-tight mb-1">{stat.value}</div>
                <div className="text-xs sm:text-sm font-medium text-slate-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}