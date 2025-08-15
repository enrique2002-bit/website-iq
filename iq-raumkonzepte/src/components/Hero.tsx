import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      <Image
        src="/assets/hero-poster.jpg"
        alt="Hero Background"
        layout="fill"
        objectFit="cover"
        className="absolute z-0"
      />
      <div className="relative z-10 text-center glass-bg p-8 rounded-lg">
        <h1 className="text-4xl font-display text-ink mb-4">
          Präzision gefertigt — von Ihrer Zeichnung zur Produktion.
        </h1>
        <p className="text-lg text-muted mb-8">
          IQ Raumkonzepte — CNC-Fertigung (Holzher 5-Achsen). Schnell. Präzise. Produktionsreif.
        </p>
        <div className="flex justify-center space-x-4">
          <motion.button
            className="bg-accent text-white py-2 px-4 rounded-lg"
            whileHover={{ scale: 1.05 }}
          >
            Angebot anfragen
          </motion.button>
          <motion.button
            className="border border-accent text-accent py-2 px-4 rounded-lg"
            whileHover={{ scale: 1.05 }}
          >
            Projekte ansehen
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default Hero;