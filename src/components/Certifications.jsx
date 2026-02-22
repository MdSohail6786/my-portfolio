import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, CheckCircle, Clock } from 'lucide-react';

const Certifications = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const certifications = [
    {
      name: 'SAP Certified Associate – ABAP Backend Development',
      issuer: 'SAP SE',
      status: 'In Progress',
      statusColor: 'amber',
      icon: '🎯',
    },
    {
      name: 'SAP S/4HANA Fundamentals',
      issuer: 'SAP SE',
      status: 'In Progress',
      statusColor: 'amber',
      icon: '🚀',
    },
    {
      name: 'Capgemini Internal Training – SAP ABAP',
      issuer: 'Capgemini',
      status: 'Completed',
      statusColor: 'green',
      icon: '✨',
    },
  ];

  const CertificationCard = ({ cert, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateY: -10 }}
      animate={inView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ 
        scale: 1.05, 
        y: -10,
        rotateX: 5,
        boxShadow: '0 20px 40px rgba(201, 168, 76, 0.3)'
      }}
      className="relative group"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Card with Gold Shimmer Border */}
      <div className="relative glass-card p-8 rounded-xl border-2 border-gold/30 overflow-hidden">
        {/* Animated Shimmer Border */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        
        {/* Certificate Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
          className="text-4xl mb-4"
        >
          {cert.icon}
        </motion.div>

        {/* Certificate Content */}
        <div className="relative z-10">
          {/* Issuer Logo Placeholder */}
          <div className="w-16 h-16 bg-gradient-to-br from-sap-blue to-gold rounded-lg flex items-center justify-center mb-4">
            <Award className="w-8 h-8 text-white" />
          </div>

          {/* Certificate Name */}
          <h3 className="text-xl font-bold text-text-primary mb-2">
            {cert.name}
          </h3>

          {/* Issuer */}
          <p className="text-text-muted mb-4">{cert.issuer}</p>

          {/* Status Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium"
               style={{
                 backgroundColor: cert.statusColor === 'green' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(251, 191, 36, 0.2)',
                 color: cert.statusColor === 'green' ? '#22c55e' : '#fbbf24',
                 border: `1px solid ${cert.statusColor === 'green' ? 'rgba(34, 197, 94, 0.3)' : 'rgba(251, 191, 36, 0.3)'}`
               }}
          >
            {cert.status === 'Completed' ? (
              <CheckCircle size={16} />
            ) : (
              <Clock size={16} />
            )}
            <span>{cert.status}</span>
          </div>
        </div>

        {/* Decorative Corner Elements */}
        <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-gold/50" />
        <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-gold/50" />
      </div>
    </motion.div>
  );

  return (
    <section id="certifications" className="relative py-20 bg-navy">
      {/* Background Section Number */}
      <div className="section-number text-gold top-10 right-10">04</div>
      
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-gold uppercase tracking-wider">
            Certifications
          </span>
          <h2 className="text-4xl lg:text-5xl font-playfair font-bold gradient-text mt-2">
            Credentials & Learning
          </h2>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          ref={ref}
          className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {certifications.map((cert, index) => (
            <CertificationCard
              key={cert.name}
              cert={cert}
              index={index}
            />
          ))}
        </motion.div>

        {/* Additional Learning Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="glass-card p-8 rounded-xl border border-gold/30 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold gradient-text mb-4">
              Continuous Learning Journey
            </h3>
            <p className="text-text-muted leading-relaxed">
              Committed to staying at the forefront of SAP technologies and best practices. 
              Currently pursuing advanced certifications in ABAP development and S/4HANA 
              to enhance technical expertise and deliver greater value to global projects.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
