"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FolderGit2 } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "GroundTrack",
      description: "Satellite asset lifecycle platform designed to track technical operations, manage equipment inventory, and monitor lifecycle metrics.",
      technologies: ["Spring Boot", "Angular", "PostgreSQL", "Tailwind CSS"],
    },
    {
      title: "DataReportX",
      description: "Automated data reporting and analytics platform for generating secure PDF reports and visualizing BI metrics.",
      technologies: ["Python", "Pandas", "SQL", "Angular", "Spring Boot"],
    },
    {
      title: "Insurance Ticketing System",
      description: "Enterprise service ticket platform tailored for internal insurance operations with priority workflows and assignment automation.",
      technologies: ["C#", ".NET Core", "SQL Server", "Frontend UI"],
    },
  ];

  return (
    <section id="projects" className="py-24 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-background border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-2 flex flex-col h-full"
            >
              <div className="p-6 flex flex-col flex-grow">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <FolderGit2 className="w-6 h-6" />
                </div>
                
                <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                  {project.technologies.map((tech, i) => (
                    <span 
                      key={i} 
                      className="px-2.5 py-1 bg-muted/50 text-muted-foreground text-xs font-semibold uppercase tracking-wider rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <a 
                  href="#" 
                  className="inline-flex items-center text-sm font-bold text-accent hover:text-accent-hover transition-colors mt-auto"
                >
                  View Project
                  <ArrowUpRight className="ml-1 w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
