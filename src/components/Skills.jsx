import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Database, 
  Code, 
  Settings, 
  GitBranch, 
  Wrench, 
  Shield, 
  Zap,
  Cpu,
  BarChart3,
  Users,
  Target,
  Lightbulb
} from 'lucide-react';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const sapSkills = [
    { name: 'SAP ABAP Development', icon: Database, level: 95 },
    { name: 'SAP S/4HANA', icon: Cpu, level: 85 },
    { name: 'SAP SD / MM', icon: BarChart3, level: 80 },
    { name: 'SAP Retail GK / POS', icon: Settings, level: 90 },
    { name: 'Transport Management (STMS)', icon: GitBranch, level: 95 },
    { name: 'Retrofit Management', icon: Wrench, level: 85 },
    { name: 'Production Support L2', icon: Shield, level: 90 },
  ];

  const technicalSkills = [
    { name: 'VBA Automation', icon: Zap },
    { name: 'ABAP Debugging', icon: Code },
    { name: 'Hub System Configuration', icon: Settings },
    { name: 'Git / GitHub', icon: GitBranch },
  ];

  const softSkills = [
    { name: 'Global Stakeholder Management', icon: Users },
    { name: 'Ownership & Accountability', icon: Target },
    { name: 'Structured Problem Solving', icon: Lightbulb },
    { name: 'Process Optimization', icon: BarChart3 },
  ];

  const SkillCard = ({ skill, index, cardType, delay = 0 }) => {
    const Icon = skill.icon;
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: delay + index * 0.1 }}
        whileHover={{ 
          scale: 1.02, 
          y: -2
        }}
        whileHoverTransition={{ type: "spring", stiffness: 400, damping: 25 }}
        className={`glass-card p-6 rounded-lg border ${
          cardType === 'sap' ? 'border-sap-blue/30 blue-glow' : 
          cardType === 'technical' ? 'border-gold/30 gold-glow' :
          'border-white/20'
        } relative overflow-hidden group`}
      >
        {/* Shimmer Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        
        <div className="relative z-10">
          <Icon className={`w-8 h-8 mb-3 ${
            cardType === 'sap' ? 'text-sap-blue' : 
            cardType === 'technical' ? 'text-gold' :
            'text-white'
          }`} />
          <h4 className="font-semibold text-text-primary mb-2">{skill.name}</h4>
        </div>
      </motion.div>
    );
  };

  return (
    <section id="skills" className="relative py-20 bg-surface">
      {/* Background Section Number */}
      <div className="section-number text-gold top-10 right-10">03</div>
      
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-gold uppercase tracking-wider">
            Skills
          </span>
          <h2 className="text-4xl lg:text-5xl font-playfair font-bold gradient-text mt-2">
            Technical Arsenal
          </h2>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          ref={ref}
          className="grid lg:grid-cols-3 gap-8"
        >
          {/* SAP Core Skills */}
          <div className="space-y-6">
            <motion.h3
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-2xl font-bold text-sap-blue mb-6"
            >
              SAP Core
            </motion.h3>
            {sapSkills.map((skill, index) => (
              <SkillCard
                key={skill.name}
                skill={skill}
                index={index}
                cardType="sap"
                delay={0.3}
              />
            ))}
          </div>

          {/* Technical Skills */}
          <div className="space-y-6">
            <motion.h3
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-2xl font-bold text-gold mb-6"
            >
              Technical
            </motion.h3>
            {technicalSkills.map((skill, index) => (
              <SkillCard
                key={skill.name}
                skill={skill}
                index={index}
                cardType="technical"
                delay={0.5}
              />
            ))}
          </div>

          {/* Soft Skills */}
          <div className="space-y-6">
            <motion.h3
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-2xl font-bold text-white mb-6"
            >
              Soft Skills
            </motion.h3>
            {softSkills.map((skill, index) => (
              <SkillCard
                key={skill.name}
                skill={skill}
                index={index}
                cardType="soft"
                delay={0.7}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
