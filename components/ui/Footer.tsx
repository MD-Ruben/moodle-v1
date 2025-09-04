"use client";

import { motion } from "framer-motion";
import { Facebook, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const footerSections = [
    {
      title: "Formation",
      links: [
        { label: "Cours en ligne", href: "#" },
        { label: "Certifications", href: "#" },
        { label: "Projets pratiques", href: "#" },
        { label: "Formation continue", href: "#" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Centre d'aide", href: "#" },
        { label: "Contact", href: "#" },
        { label: "FAQ", href: "#" },
        { label: "Communauté", href: "#" },
      ],
    },
    {
      title: "Entreprise",
      links: [
        { label: "À propos", href: "#" },
        { label: "Carrières", href: "#" },
        { label: "Partenaires", href: "#" },
        { label: "Presse", href: "#" },
      ],
    },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  const contactInfo = [
    {
      icon: Mail,
      value: "contact@es-btp.fr",
      href: "mailto:contact@es-btp.fr",
    },
    { icon: Phone, value: "+33 1 23 45 67 89", href: "tel:+33123456789" },
    { icon: MapPin, value: "Paris, France", href: "#" },
  ];

  return (
    <footer
      className={cn("relative z-10 bg-neutral-900 text-white py-16", className)}
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Logo et Description */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center space-x-3 mb-4"
            >
              <div className="w-10 h-10 bg-gradient-brand rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">ES</span>
              </div>
              <span className="text-xl font-bold">ES BTP</span>
            </motion.div>
            <p className="text-neutral-400 mb-6 leading-relaxed">
              L'excellence dans la formation du bâtiment et des travaux publics.
              Nous formons les professionnels de demain avec des méthodes
              modernes et des technologies de pointe.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              {contactInfo.map((contact, index) => (
                <motion.a
                  key={contact.value}
                  href={contact.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3 text-neutral-400 hover:text-white transition-colors"
                >
                  <contact.icon className="w-4 h-4" />
                  <span>{contact.value}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          {footerSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="font-semibold mb-4 text-lg">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: sectionIndex * 0.1 + linkIndex * 0.05,
                    }}
                    viewport={{ once: true }}
                  >
                    <a
                      href={link.href}
                      className="text-neutral-400 hover:text-white transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Social Links et Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-neutral-800 mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center hover:scale-110 transition-transform cursor-pointer group"
                >
                  <social.icon className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                </motion.a>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-center md:text-right">
              <p className="text-neutral-400">
                &copy; 2024 ES BTP. Tous droits réservés.
              </p>
              <p className="text-sm text-neutral-500 mt-1">
                Conçu avec ❤️ pour l'excellence du BTP
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-primary rounded-full opacity-5"></div>
        <div className="absolute -bottom-20 -left-20 w-32 h-32 bg-gradient-secondary rounded-full opacity-5"></div>
      </div>
    </footer>
  );
}
