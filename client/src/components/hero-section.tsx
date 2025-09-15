import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Github, Linkedin, Twitter, Instagram, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const roles = ["Software Developer", "Rustacean", "Linux Enthusiast"];

export function HeroSection() {
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center pt-16" data-testid="hero-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <div className="text-sm font-medium text-muted-foreground mb-4" data-testid="hero-greeting">
              Hello world!
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="hero-title">
              I'm <span className="text-primary">Sachin Dharankar</span>
            </h1>
            <div className="text-xl md:text-2xl text-muted-foreground mb-6 h-8" data-testid="hero-role">
              <span className="typewriter">{roles[currentRole]}</span>
            </div>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg" data-testid="hero-description">
              A software developer, swimmer, and Linux enthusiast. Welcome to my little corner of the internet! where I share insights into my career, projects, knowledge, and life events.</p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button asChild className="group" data-testid="cta-contact">
                <Link href="/contact">
                  Let's Talk
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button variant="outline" asChild data-testid="cta-portfolio">
                <Link href="/projects">View Portfolio</Link>
              </Button>
            </div>
            <div className="flex space-x-4" data-testid="social-links">
              <a 
                href="https://github.com" 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="social-github"
              >
                <Github className="h-5 w-5" />
              </a>
              <a 
                href="https://linkedin.com" 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="social-linkedin"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="https://twitter.com" 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="social-twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="https://instagram.com" 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="social-instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <img 
              src="/assets/hero-image.jpg" 
              alt="Alex Johnson - Professional headshot" 
              className="rounded-full shadow-2xl w-80 h-80 object-cover"
              data-testid="hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
