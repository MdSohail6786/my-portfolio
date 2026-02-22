import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Check, Trophy, MapPin } from 'lucide-react';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const responsibilities = [
    'Led retrofit activities across APAC, EU, MEIA, China, Japan & RNA',
    'Managed end-to-end SAP transport deployments across landscapes',
    'Troubleshot production POS and Hub system issues under SLA',
    'Ensured production-safe rollouts with pre/post validation protocols',
    'Built VBA automation tool for retrofit tracking & L2 reporting',
    'Coordinated with international stakeholders for deployment planning',
  ];

  const regions = ['APAC', 'EU', 'MEIA', 'China', 'Japan', 'RNA'];

  return (
    <section id="experience" className="relative py-20 bg-navy">
      {/* Background Section Number */}
      <div className="section-number text-gold top-10 right-10">02</div>
      
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-gold uppercase tracking-wider">
            Experience
          </span>
          <h2 className="text-4xl lg:text-5xl font-playfair font-bold gradient-text mt-2">
            My Professional Journey
          </h2>
        </motion.div>

        {/* Timeline with Experience Card */}
        <motion.div
          ref={ref}
          className="relative max-w-4xl mx-auto"
        >
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-sap-blue via-gold to-sap-blue opacity-30" />

          {/* Experience Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative glass-card p-8 rounded-xl border-2 border-sap-blue/30 blue-glow"
          >
            {/* Company Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                {/* Company Logo Placeholder */}
                <div className="w-16 h-16 bg-gradient-to-br from-sap-blue to-gold rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">CG</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-text-primary">Capgemini India</h3>
                  <p className="text-text-muted flex items-center">
                    <MapPin size={16} className="mr-1" />
                    Mumbai
                  </p>
                </div>
              </div>
              
              <div className="text-right">
                <div className="inline-block px-4 py-2 bg-gradient-to-r from-gold to-sap-blue text-navy font-semibold rounded-full text-sm mb-2">
                  SAP ABAP Consultant
                </div>
                <p className="text-text-muted text-sm">OCT 2024 – Present</p>
              </div>
            </div>

            {/* Project Spotlight */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="glass-card p-6 rounded-lg border border-gold/30 mb-6"
            >
              <div className="flex items-center space-x-3 mb-3">
                <Trophy className="w-6 h-6 text-gold" />
                <h4 className="text-xl font-bold text-gold">Project: Richemont International SA</h4>
              </div>
              <p className="text-text-muted">Global SAP Retail POS Rollout</p>
            </motion.div>

            {/* Responsibilities */}
            <div className="space-y-3 mb-6">
              <h4 className="text-lg font-semibold text-text-primary mb-4">Key Responsibilities</h4>
              {responsibilities.map((responsibility, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <Check className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                  <span className="text-text-muted">{responsibility}</span>
                </motion.div>
              ))}
            </div>

            {/* Region Map Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1.2 }}
              className="glass-card p-4 rounded-lg border border-sap-blue/30"
            >
              <h4 className="text-sm font-semibold text-text-primary mb-3">Global Deployment Regions</h4>
              <div className="flex flex-wrap gap-2">
                {regions.map((region, index) => (
                  <motion.div
                    key={region}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 1.3 + index * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                    className="px-3 py-1 bg-gradient-to-r from-sap-blue/20 to-gold/20 border border-sap-blue/30 rounded-full text-xs font-medium text-text-primary"
                  >
                    {region}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
