'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Sparkles, ArrowRight } from 'lucide-react';

const packages = [
  {
    name: 'Starter',
    price: '₹15,000 - ₹30,000',
    description: 'Perfect for startups and small businesses looking to establish their online presence.',
    features: [
      '5-page responsive website',
      'Mobile-first design',
      'Basic SEO setup',
      'Contact form integration',
      '1 round of revisions',
      '1 month hosting included',
    ],
    highlighted: false,
  },
  {
    name: 'Business',
    price: '₹35,000 - ₹75,000',
    description: 'Ideal for growing businesses that need a powerful digital presence.',
    features: [
      '10-page responsive website',
      'Custom UI/UX design',
      'Advanced SEO optimization',
      'CMS integration (WordPress/Next.js)',
      'Blog setup',
      'Social media integration',
      'Analytics setup',
      '3 rounds of revisions',
      '3 months hosting included',
    ],
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    name: 'Premium',
    price: '₹80,000 - ₹2,00,000',
    description: 'For established businesses and enterprises requiring a full digital experience.',
    features: [
      'Unlimited pages',
      'Custom web application',
      'Premium UI/UX design system',
      'Complete SEO strategy',
      'E-commerce integration',
      'API integrations',
      'Performance optimization',
      'Priority support',
      'Unlimited revisions',
      '6 months hosting included',
      'Dedicated project manager',
    ],
    highlighted: false,
  },
];

export function ServicesPreview() {
  return (
    <section className="py-28 relative overflow-hidden bg-white dark:bg-[#080a1c]">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full bg-purple-500/10 blur-[100px] pointer-events-none" />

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
            className="inline-flex items-center gap-1.5 bg-purple/10 border border-purple/20 text-purple dark:text-purple-light text-xs font-bold tracking-wider uppercase px-4 py-1.5 rounded-full mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Pricing Plans
          </motion.div>
          <h2 className="font-heading text-4xl md:text-5xl font-black text-navy dark:text-white mb-6">
            Transparent Pricing, <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-light via-indigo-400 to-cyan-400">Exceptional Value</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Choose the package that fits your needs. All plans include our signature quality, custom engineering, and ongoing support.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 max-w-6xl mx-auto items-stretch">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="h-full"
            >
              <Card 
                className={`relative h-full flex flex-col transition-all duration-500 overflow-hidden border ${
                  pkg.highlighted 
                    ? 'border-purple/50 dark:border-purple/50 bg-[#0e1130] text-white shadow-[0_20px_50px_rgba(139,92,246,0.25)] scale-[1.03]' 
                    : 'border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 backdrop-blur-md hover:border-purple/40 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)]'
                }`}
              >
                {pkg.badge && (
                  <div className="absolute top-0 right-0">
                    <span className="inline-flex items-center gap-1 bg-gradient-to-r from-purple to-pink-500 text-white font-bold text-xs uppercase px-5 py-1.5 rounded-bl-xl tracking-wider shadow-md">
                      {pkg.badge}
                    </span>
                  </div>
                )}
                
                <CardHeader className="pt-8 pb-6 px-8">
                  <CardTitle className={`text-2xl font-black font-heading ${pkg.highlighted ? 'text-white' : 'text-navy dark:text-white'}`}>
                    {pkg.name}
                  </CardTitle>
                  <CardDescription className={`text-sm mt-2 leading-relaxed ${pkg.highlighted ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>
                    {pkg.description}
                  </CardDescription>
                  <div className="mt-6">
                    <span className={`text-2xl md:text-3xl font-black ${pkg.highlighted ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-light to-pink-300' : 'text-navy dark:text-white'}`}>
                      {pkg.price}
                    </span>
                  </div>
                </CardHeader>
                
                <CardContent className="flex-1 flex flex-col px-8 pb-8">
                  <div className="h-px bg-slate-200 dark:bg-white/10 mb-6" />
                  <ul className="space-y-4 mb-8 flex-1">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start space-x-3">
                        <div className={`rounded-full p-0.5 mt-0.5 flex-shrink-0 flex items-center justify-center ${
                          pkg.highlighted ? 'bg-purple-light/20 text-purple-light' : 'bg-green-500/10 text-green-500'
                        }`}>
                          <Check className="h-4 w-4" />
                        </div>
                        <span className={`text-sm font-medium ${pkg.highlighted ? 'text-slate-200' : 'text-slate-600 dark:text-slate-300'}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link href={`/contact?plan=${pkg.name.toLowerCase()}`} className="w-full">
                    <Button 
                      variant={pkg.highlighted ? 'default' : 'outline'}
                      className={`w-full py-6 font-bold rounded-xl transition-all duration-300 ${
                        pkg.highlighted 
                          ? 'bg-gradient-to-r from-purple to-indigo-600 hover:from-purple-dark hover:to-indigo-700 text-white border-0 shadow-lg shadow-purple/20' 
                          : 'border-slate-300 dark:border-white/20 hover:bg-purple hover:text-white hover:border-purple'
                      }`}
                    >
                      Get Started
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-slate-500 dark:text-slate-400 mb-4 font-medium">
            Need a custom solution? We offer tailored packages for enterprise needs.
          </p>
          <Link href="/services">
            <Button variant="ghost" className="text-navy dark:text-white hover:text-purple hover:bg-transparent font-bold">
              View Full Services & Pricing <ArrowRight className="w-4 h-4 ml-1.5 inline-block" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}