import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Globe, Settings, Rocket, Download } from 'lucide-react';
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';

const Hero = () => {
  const particlesInit = async (engine) => {
    await loadFull(engine);
  };

  const particlesOptions = {
    particles: {
      number: {
        value: 80,
        density: {
          enable: true,
          value_area: 800,
        },
      },
      color: {
        value: ['#007DB8', '#C9A84C'],
      },
      shape: {
        type: 'circle',
      },
      opacity: {
        value: 0.5,
        random: true,
        anim: {
          enable: true,
          speed: 1,
          opacity_min: 0.1,
          sync: false,
        },
      },
      size: {
        value: 3,
        random: true,
        anim: {
          enable: true,
          speed: 2,
          size_min: 0.1,
          sync: false,
        },
      },
      line_linked: {
        enable: true,
        distance: 150,
        color: '#007DB8',
        opacity: 0.2,
        width: 1,
      },
      move: {
        enable: true,
        speed: 1,
        direction: 'none',
        random: false,
        straight: false,
        out_mode: 'out',
        bounce: false,
        attract: {
          enable: false,
          rotateX: 600,
          rotateY: 1200,
        },
      },
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: {
          enable: true,
          mode: 'grab',
        },
        onclick: {
          enable: true,
          mode: 'push',
        },
        resize: true,
      },
      modes: {
        grab: {
          distance: 140,
          line_linked: {
            opacity: 0.5,
          },
        },
        push: {
          particles_nb: 4,
        },
      },
    },
    retina_detect: true,
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Particles Background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={particlesOptions}
        className="absolute inset-0 z-0"
      />

      {/* Animated Grain Texture Overlay */}
      <div className="absolute inset-0 opacity-20 z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-surface to-navy animate-pulse" />
      </div>

      <div className="relative z-20 container mx-auto px-6 flex items-center justify-between">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-3/5"
        >
          {/* Typing Label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block mb-6"
          >
            <span className="text-sm font-medium text-sap-blue bg-sap-blue/10 px-4 py-2 rounded-full border border-sap-blue/30">
              SAP ABAP Consultant @ Capgemini India
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-6xl lg:text-8xl font-playfair font-bold mb-6 leading-tight"
          >
            <span className="gradient-text">Mohammad</span>
            <br />
            <span className="gradient-text">Sohail</span>
          </motion.h1>

          {/* Subheading */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-xl lg:text-2xl text-text-muted mb-4"
          >
            SAP ABAP · Retail POS · S/4HANA · SD/MM
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="text-lg text-text-muted mb-8 max-w-2xl"
          >
            Engineering precision across 6 global regions. 
            <br />
            Automating what others track manually.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.a
              href="#contact"
              className="px-8 py-3 bg-gradient-to-r from-sap-blue to-gold text-white rounded-full font-medium hover:shadow-lg hover:shadow-gold/25 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch
            </motion.a>
            <motion.a
              href="#about"
              className="px-8 py-3 border border-gold text-gold rounded-full font-medium hover:bg-gold hover:text-navy transition-all duration-300 gold-glow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More
            </motion.a>
            <motion.a
              href="/Mohammad_Sohail_Resume.pdf"
              download
              className="px-8 py-3 border border-sap-blue text-sap-blue rounded-full font-medium hover:bg-sap-blue hover:text-white transition-all duration-300 blue-glow flex items-center justify-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </motion.a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-text-muted"
            >
              <ChevronDown size={24} />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right Side - Avatar and Badges */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="hidden lg:block relative"
        >
          {/* Avatar with rotating ring */}
          <div className="relative w-64 h-64">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full bg-gradient-to-r from-gold via-sap-blue to-gold p-1"
            >
              <div className="w-full h-full bg-navy rounded-full flex items-center justify-center">
                <div className="w-56 h-56 bg-surface rounded-full flex items-center justify-center border-2 border-sap-blue/30">
                  <span className="text-4xl font-playfair font-bold gradient-text">MS</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Orbiting Badges */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0"
          >
            <motion.div
              className="absolute top-0 -left-8 glass-card px-4 py-2 rounded-full flex items-center space-x-2"
              style={{ transformOrigin: '136px 136px' }}
            >
              <Globe size={16} className="text-gold" />
              <span className="text-sm font-medium">6 Regions</span>
            </motion.div>
            
            <motion.div
              className="absolute top-1/2 -right-8 glass-card px-4 py-2 rounded-full flex items-center space-x-2"
              style={{ transformOrigin: '136px 136px', transform: 'rotate(90deg) translateY(-136px)' }}
            >
              <Settings size={16} className="text-sap-blue" />
              <span className="text-sm font-medium">ABAP Expert</span>
            </motion.div>
            
            <motion.div
              className="absolute bottom-0 -left-8 glass-card px-4 py-2 rounded-full flex items-center space-x-2"
              style={{ transformOrigin: '136px 136px', transform: 'rotate(180deg) translateY(-136px)' }}
            >
              <Rocket size={16} className="text-gold" />
              <span className="text-sm font-medium">Automation</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
