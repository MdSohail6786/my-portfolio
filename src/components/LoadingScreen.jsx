import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 bg-navy z-50 flex items-center justify-center"
    >
      <div className="relative">
        <motion.div
          initial={{ scale: 0, rotate: 0 }}
          animate={{ scale: 1, rotate: 360 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="w-32 h-32 border-4 border-gold rounded-full"
        />
        <motion.div
          initial={{ scale: 0, rotate: 0 }}
          animate={{ scale: 0.8, rotate: -360 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 w-32 h-32 border-4 border-sap-blue rounded-full"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="text-4xl font-playfair font-bold gradient-text">MS</span>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
