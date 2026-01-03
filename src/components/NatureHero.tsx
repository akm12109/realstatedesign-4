'use client';

import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from './ui/button';
import { Volume2, VolumeX } from 'lucide-react';
import Image from 'next/image';

export default function NatureHero() {
  const [isMuted, setIsMuted] = useState(true);
  const { scrollYProgress } = useScroll();

  const villaScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const leavesTranslateY = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const leavesTranslateX = useTransform(scrollYProgress, [0, 1], [0, 50]);

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Layer 1: Sky/Mountains (Fixed Background) */}
      <motion.div className="absolute inset-0">
        <Image
          src="https://picsum.photos/seed/sky/1920/1080"
          alt="Sky and mountains background"
          fill
          style={{ objectFit: 'cover' }}
          className="brightness-90"
          data-ai-hint="sky mountains"
        />
      </motion.div>

      {/* Layer 2: Villa Architecture */}
      <motion.div
        className="absolute inset-0"
        style={{ scale: villaScale }}
      >
        <Image
          src="https://picsum.photos/seed/villa/1920/1080"
          alt="Modern villa architecture"
          fill
          style={{ objectFit: 'cover' }}
          className="brightness-75"
          data-ai-hint="modern villa"
        />
      </motion.div>
      
      {/* Layer 3: Leaves */}
      <motion.div
        className="absolute -top-10 -left-20 w-[400px] h-[400px] pointer-events-none"
        style={{ y: leavesTranslateY, x: leavesTranslateX }}
      >
        <Image
          src="/images/leaf-1.png"
          alt="Leaf overlay"
          width={400}
          height={400}
          data-ai-hint="leaf"
        />
      </motion.div>
       <motion.div
        className="absolute -bottom-20 -right-20 w-[500px] h-[500px] pointer-events-none"
        style={{ y: leavesTranslateY, x: -leavesTranslateX }}
      >
        <Image
          src="/images/leaf-2.png"
          alt="Leaf overlay"
          width={500}
          height={500}
          data-ai-hint="leaf"
        />
      </motion.div>


      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-cream bg-black bg-opacity-30">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="font-heading text-6xl md:text-8xl lg:text-9xl italic"
        >
          Return to Your Roots.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeInOut' }}
          className="mt-4 text-lg md:text-xl max-w-2xl"
        >
          Discover a sanctuary where modern luxury meets the tranquility of nature.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeInOut' }}
          className="mt-8"
        >
          <Button
            size="lg"
            className="bg-terracotta text-cream hover:bg-terracotta/90 rounded-full px-8 py-6 text-lg font-bold transition-transform duration-300 hover:scale-105"
          >
            Experience the Silence
          </Button>
        </motion.div>
      </div>

      {/* Sound Toggle */}
      <div className="absolute top-6 right-6 z-20">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsMuted(!isMuted)}
          className="rounded-full text-cream hover:bg-white/10"
        >
          {isMuted ? <VolumeX /> : <Volume2 />}
          <span className="sr-only">Toggle ambient sounds</span>
        </Button>
      </div>
    </div>
  );
}
