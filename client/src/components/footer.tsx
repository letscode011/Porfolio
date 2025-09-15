import { Link } from "wouter";
import { Github, Linkedin, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img
                src="/assets/logo.png"
                alt="Logo"
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="text-lg font-semibold">Sachin Dharankar</span>
            </div>
            <p className="text-muted-foreground" data-testid="footer-description">
              Full Stack Developer passionate about creating amazing digital experiences.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2" data-testid="footer-links">
              <Link href="/about" className="block text-muted-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link href="/work" className="block text-muted-foreground hover:text-primary transition-colors">
                Work
              </Link>
              <Link href="/projects" className="block text-muted-foreground hover:text-primary transition-colors">
                Projects
              </Link>
              <Link href="/blog" className="block text-muted-foreground hover:text-primary transition-colors">
                Blog
              </Link>
              <Link href="/contact" className="block text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Technologies</h4>
            <div className="space-y-2" data-testid="footer-technologies">
              <span className="block text-muted-foreground">React & Next.js</span>
              <span className="block text-muted-foreground">Node.js & Express</span>
              <span className="block text-muted-foreground">PostgreSQL & MongoDB</span>
              <span className="block text-muted-foreground">AWS & Docker</span>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4" data-testid="footer-social">
              <a href="https://github.com" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground text-sm">
          <p className="mb-1">Designed with ❤️ by Sachin Dharankar.</p>
          <p>Copyright &copy; {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}
