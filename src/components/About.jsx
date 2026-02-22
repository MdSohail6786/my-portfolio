import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Globe, Rocket, Settings } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import profileImage from '../assets/images/profile-placeholder.jpg';

const Counter = ({ end, duration = 2, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  useEffect(() => {
    if (inView) {
      let startTime = null;
      const animateCount = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        
        setCount(Math.floor(progress * end));
        
        if (progress < 1) {
          requestAnimationFrame(animateCount);
        }
      };
      
      requestAnimationFrame(animateCount);
    }
  }, [inView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" className="relative py-20 bg-surface">
      {/* Background Section Number */}
      <div className="section-number text-gold top-10 right-10">01</div>
      
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left: Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-80 h-80 mx-auto lg:mx-0">
              {/* Geometric Gold Border */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0"
              >
                <div className="w-full h-full border-4 border-gold rotate-45 transform" />
              </motion.div>
              
              {/* Inner Frame */}
              <div className="absolute inset-4 bg-surface border-2 border-sap-blue/30 rounded-lg flex items-center justify-center overflow-hidden">
                <div className="w-64 h-64 bg-navy rounded-lg border border-gold/50 overflow-hidden">
                  <img 
                    src={profileImage} 
                    alt="Mohammad Sohail" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="w-full h-full bg-navy rounded-lg flex items-center justify-center border border-gold/50" style={{display: 'none'}}>
                    <span className="text-5xl font-playfair font-bold gradient-text">MS</span>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-sap-blue to-gold rounded-full opacity-80"
              />
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br from-gold to-sap-blue rounded-full opacity-80"
              />
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Section Tag */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="inline-block"
            >
              <span className="text-sm font-medium text-gold uppercase tracking-wider">
                About Me
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="text-4xl lg:text-5xl font-playfair font-bold gradient-text"
            >
              Precision. Ownership. Global Impact.
            </motion.h2>

            {/* Bio Paragraphs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 1 }}
              className="space-y-4 text-text-muted leading-relaxed"
            >
              <p>
                I am an SAP ABAP consultant specializing in Retail POS systems with 
                global deployment exposure through the Richemont International SA project. 
                My core expertise lies in leading retrofit activities, managing transport 
                deployments, troubleshooting POS and Hub systems, and ensuring stable 
                production rollouts across international regions including APAC, EU, MEIA, 
                China, Japan, and RNA.
              </p>
              <p>
                I am driven by ownership, operational excellence, and automation. Beyond 
                execution, I focus on optimizing processes — exemplified by building a 
                VBA-based automation tool to streamline global retrofit tracking and L2 
                reporting. My approach emphasizes structured planning, clean transport 
                handling, production-safe execution, and continuous efficiency improvement.
              </p>
            </motion.div>

            {/* Stats Cards */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-8"
            >
              {/* Regions Card */}
              <motion.div
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="glass-card p-4 text-center border-t-2 border-gold gold-glow"
              >
                <Globe className="w-8 h-8 text-gold mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">
                  <Counter end={6} />
                </div>
                <div className="text-xs text-text-muted">Global Regions</div>
              </motion.div>

              {/* Projects Card */}
              <motion.div
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="glass-card p-4 text-center border-t-2 border-sap-blue blue-glow"
              >
                <Rocket className="w-8 h-8 text-sap-blue mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">
                  <Counter end={15} suffix="+" />
                </div>
                <div className="text-xs text-text-muted">Projects Delivered</div>
              </motion.div>

              {/* Clients Card */}
              <motion.div
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="glass-card p-4 text-center border-t-2 border-gold gold-glow"
              >
                <Settings className="w-8 h-8 text-gold mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">
                  <Counter end={50} suffix="+" />
                </div>
                <div className="text-xs text-text-muted">Happy Clients</div>
              </motion.div>

              {/* Years Experience Card */}
              <motion.div
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="glass-card p-4 text-center border-t-2 border-sap-blue blue-glow"
              >
                <Rocket className="w-8 h-8 text-sap-blue mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">
                  <Counter end={2} suffix="+" />
                </div>
                <div className="text-xs text-text-muted">Years Experience</div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
