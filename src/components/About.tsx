"use client";

import { motion } from "framer-motion";
import { Server, Database, LineChart, Code2 } from "lucide-react";

export default function About() {
  const expertises = [
    {
      title: "Enterprise application development",
      icon: <Code2 className="w-6 h-6 text-primary" />,
    },
    {
      title: "Backend APIs and microservices",
      icon: <Server className="w-6 h-6 text-accent" />,
    },
    {
      title: "Data automation and analytics systems",
      icon: <Database className="w-6 h-6 text-primary" />,
    },
    {
      title: "Business intelligence integrations",
      icon: <LineChart className="w-6 h-6 text-accent" />,
    },
  ];

  return (
    <section id="about" className="py-24 bg-card/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-8"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              Achref Neji is a software engineer specializing in full-stack development and data-driven platforms. He designs scalable systems using modern technologies such as <strong className="text-foreground">Angular, Spring Boot, .NET, and cloud-oriented architectures</strong>.
            </p>
            <p>
              Currently working on advanced data analytics and reporting systems within consulting and telecom sectors.
            </p>
            
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {expertises.map((item, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 rounded-xl bg-background border border-border shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex-shrink-0 mt-1">{item.icon}</div>
                  <span className="text-sm font-medium text-foreground">{item.title}</span>
                </div>
              ))}
              <div className="flex items-start space-x-3 p-4 rounded-xl bg-background border border-border shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex-shrink-0 mt-1"><Code2 className="w-6 h-6 text-primary" /></div>
                  <span className="text-sm font-medium text-foreground">Frontend interfaces for operational dashboards</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-primary/5 rounded-3xl p-8 border border-primary/10 relative overflow-hidden h-full flex flex-col justify-center"
          >
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-bl-full mix-blend-multiply blur-xl"></div>
             <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/20 rounded-tr-full mix-blend-multiply blur-xl"></div>
             
             <h3 className="text-2xl font-bold text-foreground mb-4">Fast Facts</h3>
             <ul className="space-y-4 text-foreground/80">
               <li className="flex justify-between items-center border-b border-border/50 pb-2">
                 <span className="font-semibold text-muted-foreground">Location</span>
                 <span>Boumhel, Tunisia</span>
               </li>
               <li className="flex justify-between items-center border-b border-border/50 pb-2">
                 <span className="font-semibold text-muted-foreground">Email</span>
                 <a href="mailto:achrefneji19@gmail.com" className="hover:text-primary transition-colors">achrefneji19@gmail.com</a>
               </li>
               <li className="flex justify-between items-center border-b border-border/50 pb-2">
                 <span className="font-semibold text-muted-foreground">Phone</span>
                 <span>(+216) 54742272</span>
               </li>
               <li className="flex justify-between items-center">
                 <span className="font-semibold text-muted-foreground">LinkedIn</span>
                 <a href="#" className="hover:text-primary transition-colors text-primary font-medium">Achref Neji</a>
               </li>
             </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
