import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Github, Mail } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    {
      icon: Linkedin,
      href: 'https://linkedin.com/in/mohammad-sohail-851638286',
      label: 'LinkedIn',
    },
    {
      icon: Github,
      href: 'https://github.com/MdSohail6786',
      label: 'GitHub',
    },
    {
      icon: Mail,
      href: 'mailto:Sohail6786md@gmail.com',
      label: 'Email',
    },
  ];

  return (
    <footer className="relative bg-navy border-t border-gradient-to-r from-sap-blue to-gold">
      {/* Gradient Border */}
      <div className="h-1 bg-gradient-to-r from-sap-blue via-gold to-sap-blue" />
      
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-left"
          >
            <p className="text-text-muted">
              Mohammad Sohail © 2025 — SAP ABAP Consultant
            </p>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center space-x-6"
          >
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.label === 'Email' ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.2, 
                    y: -3,
                    color: '#C9A84C'
                  }}
                  className="text-text-muted hover:text-gold transition-all duration-300"
                >
                  <Icon size={20} />
                </motion.a>
              );
            })}
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
