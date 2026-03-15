"use client";

import { motion } from "framer-motion";
import { Code, Layers, Database, Terminal, Globe2, MessageSquare } from "lucide-react";

export default function Skills() {
  const categories = [
    {
      title: "Languages",
      icon: <Code className="w-5 h-5" />,
      skills: ["HTML", "CSS", "Python", "C#", "C", "C++"],
      color: "from-blue-500/20 to-cyan-500/20",
      textColor: "text-blue-600 dark:text-blue-400"
    },
    {
      title: "Frameworks",
      icon: <Layers className="w-5 h-5" />,
      skills: ["Spring Boot", "Angular", "Node.js", "Symfony", ".NET"],
      color: "from-purple-500/20 to-pink-500/20",
      textColor: "text-purple-600 dark:text-purple-400"
    },
    {
      title: "Databases",
      icon: <Database className="w-5 h-5" />,
      skills: ["MySQL", "Oracle"],
      color: "from-green-500/20 to-emerald-500/20",
      textColor: "text-green-600 dark:text-green-400"
    },
    {
      title: "Tools",
      icon: <Terminal className="w-5 h-5" />,
      skills: ["Git", "GitHub", "GitLab", "Docker", "VMware", "PhpMyAdmin"],
      color: "from-orange-500/20 to-red-500/20",
      textColor: "text-orange-600 dark:text-orange-400"
    },
    {
      title: "Concepts",
      icon: <Globe2 className="w-5 h-5" />,
      skills: ["DevOps Fundamentals", "Cloud Systems", "Data Platforms"],
      color: "from-indigo-500/20 to-blue-500/20",
      textColor: "text-indigo-600 dark:text-indigo-400"
    },
    {
      title: "Languages (Spoken)",
      icon: <MessageSquare className="w-5 h-5" />,
      skills: ["Arabic (Native)", "French (Professional)", "English (Professional)"],
      color: "from-yellow-500/20 to-amber-500/20",
      textColor: "text-yellow-600 dark:text-yellow-400"
    }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            Technical <span className="text-primary">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-lg transition-transform hover:-translate-y-1 relative group"
            >
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity -z-10`}></div>
              
              <div className="flex items-center mb-6">
                <div className={`w-10 h-10 rounded-xl bg-background flex items-center justify-center border border-border shadow-sm mr-4 ${category.textColor}`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1.5 bg-background border border-border/60 text-muted-foreground text-sm font-medium rounded-lg shadow-sm group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
