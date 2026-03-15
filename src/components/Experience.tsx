"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Software Engineering Intern",
      company: "Arabsat",
      location: "Riyadh, Saudi Arabia",
      period: "01/01/2026 — Present",
      responsibilities: [
        "Developing a digital platform for satellite ground station asset management",
        "Designing backend services using Spring Boot and PostgreSQL",
        "Building Angular interfaces for asset lifecycle monitoring",
        "Implementing modules for equipment inventory and maintenance tracking",
        "Integrating data visualization dashboards for technical operations monitoring",
      ],
    },
    {
      role: "Software Developer Intern",
      company: "Al Baraka Insurance",
      location: "Tunisia",
      period: "01/01/2026 — Present",
      responsibilities: [
        "Designed and implemented an internal ticket management system",
        "Developed backend APIs using C# and .NET Core",
        "Built responsive frontend interfaces for ticket tracking",
        "Implemented ticket assignment and priority workflows",
        "Connected application services to relational databases",
      ],
    },
    {
      role: "Data / BI Intern",
      company: "KPMG Tunisia",
      location: "Tunisia",
      period: "01/06/2025 — 31/07/2025",
      responsibilities: [
        "Developed a data automation and reporting platform using Angular and Spring Boot",
        "Implemented secure access protocols for BI dashboards",
        "Automated generation of PDF reports for analytics",
        "Integrated Python, Pandas and SQL for data analysis workflows",
        "Collaborated with consulting teams to integrate BI tools into operations",
      ],
    },
    {
      role: "Insurance Intern",
      company: "At-Takafulia",
      location: "Boumhel, Tunisia",
      period: "01/08/2023 — 31/10/2023",
      responsibilities: [
        "Participated in risk analysis and underwriting processes",
        "Assisted with contract updates and policy management",
        "Supported claims processing and customer databases",
        "Prepared insurance proposals and documentation",
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            Professional <span className="text-primary">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative pl-8 sm:pl-0"
            >
              {/* Timeline dot and line (desktop) */}
              <div className="hidden sm:block absolute left-[50%] top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 group-last:bottom-auto"></div>
              
              <div className={`sm:flex items-center justify-between w-full ${index % 2 === 0 ? "sm:flex-row-reverse" : ""}`}>
                
                {/* Center marker */}
                <div className="hidden sm:flex absolute left-1/2 -ml-3 w-6 h-6 rounded-full bg-primary border-4 border-background items-center justify-center shadow-md z-10">
                  <div className="w-2 h-2 rounded-full bg-accent"></div>
                </div>

                <div className="sm:w-5/12 ml-4 sm:ml-0 bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bold text-foreground mb-1">{exp.role}</h3>
                  <div className="flex items-center text-primary font-semibold mb-4 text-sm sm:text-base">
                    <Briefcase className="w-4 h-4 mr-2" />
                    {exp.company}
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-4 text-xs sm:text-sm text-muted-foreground">
                    <span className="flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1" />
                      {exp.period}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="w-3.5 h-3.5 mr-1" />
                      {exp.location}
                    </span>
                  </div>

                  <ul className="space-y-2 mt-4 border-t border-border pt-4">
                    {exp.responsibilities.map((task, i) => (
                      <li key={i} className="flex items-start text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 mr-2 flex-shrink-0"></span>
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
