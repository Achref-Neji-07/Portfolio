"use client";

import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="flex items-center space-x-2">
            <span className="font-bold text-2xl text-primary">Achref<span className="text-accent">.</span></span>
          </div>

          <div className="flex items-center space-x-6">
            <a 
              href="#" 
              className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all border border-border"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href="mailto:achrefneji19@gmail.com" 
              className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-accent/10 transition-all border border-border"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a 
              href="#" 
              className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all border border-border"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>

        </div>

        <div className="mt-8 pt-8 border-t border-border/50 text-center flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© {currentYear} Achref Neji. All rights reserved.</p>
          <p className="mt-4 sm:mt-0 font-medium">Built with Next.js, Tailwind & Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
