"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

export default function Education() {
  const certifications = [
    "AWS Academy Graduate — Cloud Foundations",
    "Cybersecurity Certificate — GoMyCode",
    "Project Management Fundamentals — GoMyCode"
  ];

  return (
    <section id="education" className="py-24 bg-card/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Education Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8 flex items-center">
              <GraduationCap className="w-8 h-8 text-primary mr-3" />
              <h2 className="text-3xl font-bold tracking-tight text-foreground">Education</h2>
            </div>
            
            <div className="bg-background border border-border rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-10 group-hover:bg-primary/20 transition-colors"></div>
              
              <div className="text-sm font-semibold text-primary mb-2">2021 — 2026</div>
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Engineering Degree in Financial IT
              </h3>
              
              <p className="text-lg text-muted-foreground font-medium mb-2">
                ESPRIT <span className="text-sm font-normal">— Private Higher School of Engineering and Technology</span>
              </p>
              
              <div className="text-sm text-muted-foreground/80 mt-4 flex items-center">
                <span className="w-2 h-2 rounded-full bg-accent mr-2"></span>
                Ariana, Tunisia
              </div>
            </div>
          </motion.div>

          {/* Certifications Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="mb-8 flex items-center">
              <Award className="w-8 h-8 text-accent mr-3" />
              <h2 className="text-3xl font-bold tracking-tight text-foreground">Certifications</h2>
            </div>
            
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div 
                  key={index}
                  className="bg-background border border-border rounded-xl p-6 shadow-sm hover:shadow-md hover:border-accent/50 transition-all flex items-center group cursor-default"
                >
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mr-4 group-hover:bg-accent/20 transition-colors">
                    <Award className="w-6 h-6 text-accent" />
                  </div>
                  <h4 className="text-lg font-medium text-foreground">{cert}</h4>
                </div>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
