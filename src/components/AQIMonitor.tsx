'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Leaf, CloudCog } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import CountUp from 'react-countup';

const AQIMonitor = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  
  return (
    <section ref={ref} className="py-20 sm:py-32 bg-cream">
      <div className="container mx-auto px-4">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="text-center mb-12"
        >
            <h2 className="font-heading text-5xl md:text-7xl italic">A Healthier Way of Living</h2>
            <p className="max-w-3xl mx-auto mt-4 text-lg">Breathe the difference. See how life at Vana Estate compares to the city.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeInOut', delay: 0.2 }}
          >
            <Card className="bg-city-grey/20 border-none rounded-2xl h-full">
              <CardHeader className="flex-row items-center gap-4">
                <CloudCog className="w-10 h-10 text-gray-500" />
                <CardTitle className="font-heading text-3xl text-gray-700">City Life</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-lg text-gray-600">Average Air Quality Index</p>
                <div className="text-7xl font-bold text-gray-800 my-4">
                    {isInView && <CountUp end={350} duration={3} />}
                </div>
                <p className="text-red-500 font-bold text-xl">(Hazardous)</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeInOut', delay: 0.4 }}
          >
            <Card className="bg-sage-green/30 border-none rounded-2xl h-full">
              <CardHeader className="flex-row items-center gap-4">
                <Leaf className="w-10 h-10 text-green-800" />
                <CardTitle className="font-heading text-3xl text-forest">Vana Estate</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-lg text-green-900">Average Air Quality Index</p>
                <div className="text-7xl font-bold text-green-900 my-4">
                    {isInView && <CountUp end={45} duration={3} />}
                </div>
                <p className="text-green-700 font-bold text-xl">(Pure Air)</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AQIMonitor;
