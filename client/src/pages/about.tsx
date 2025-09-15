import { useEffect, useRef } from "react";

interface Skill {
  name: string;
  level: number;
  category: string;
}

const skills: Skill[] = [
  { name: "React/Next.js", level: 95, category: "Frontend" },
  { name: "TypeScript", level: 90, category: "Frontend" },
  { name: "Tailwind CSS", level: 85, category: "Frontend" },
  { name: "Node.js", level: 90, category: "Backend" },
  { name: "Python", level: 80, category: "Backend" },
  { name: "PostgreSQL", level: 85, category: "Backend" },
  { name: "AWS", level: 85, category: "Cloud & DevOps" },
  { name: "Docker", level: 75, category: "Cloud & DevOps" },
  { name: "CI/CD", level: 80, category: "Cloud & DevOps" },
];

const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "3", label: "Countries" },
  { value: "2", label: "Companies" },
  { value: "5+", label: "Projects Delivered" },
];

export default function About() {
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const skillBars = entry.target.querySelectorAll('.skill-bar');
            skillBars.forEach((bar) => {
              bar.classList.add('animate');
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skillsByCategory = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="about-title">
              About Me
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="about-intro">
              I’m Sachin Dharankar, By profession, I’m a Software Developer. Born in India in the 2000s, I’ve had the chance to live in three cities—Pune, Stuttgart, Ludwigsburg and have traveled fairly across India and Europe.
            </p>
          </div>

          <div className="grid lg:grid-cols-[1.8fr_2fr] gap-12 items-center mb-16">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                alt="Modern developer workspace with multiple monitors" 
                className="rounded-xl shadow-lg"
                data-testid="about-workspace-image"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6" data-testid="about-journey-title">
                My Journey
              </h2>
              <p className="text-muted-foreground mb-6" data-testid="about-journey-description">
                Started as a curious student fascinated by how Games work, I've grown into a developer 
                with experience across multiple technologies. From tradiotional object oriented frameworks to modern scripting languages, 
                cloud deployment to data engineering - I love solving complex problems with elegant solutions.
              </p>
              <div className="grid grid-cols-2 gap-6" data-testid="about-stats">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center" data-testid={`stat-${index}`}>
                    <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20" ref={skillsRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12" data-testid="skills-title">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="skills-grid">
            {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
              <div key={category} className="space-y-4" data-testid={`skills-category-${category.replace(/\s+/g, '-').toLowerCase()}`}>
                <h3 className="font-semibold text-lg">{category}</h3>
                <div className="space-y-3">
                  {categorySkills.map((skill) => (
                    <div key={skill.name} data-testid={`skill-${skill.name.replace(/\s+/g, '-').toLowerCase()}`}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="bg-muted rounded-full h-2">
                        <div 
                          className="skill-bar bg-primary h-2 rounded-full" 
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6" data-testid="personal-philosophy-title">
                My Philosophy
              </h2>
              <div className="space-y-4 text-muted-foreground" data-testid="personal-philosophy-content">
                <p>
                  I believe in writing code that's not just functional, but also readable, maintainable, and scalable. 
                  Every line should serve a purpose, and every component should be crafted with care.
                </p>
                <p>
                  Collaboration is at the heart of great software. I enjoy working with diverse teams, sharing knowledge, 
                  and learning from others. The best solutions often come from combining different perspectives and expertise.
                </p>
                <p>
                  Technology evolves rapidly, and staying curious is essential. I'm always exploring new tools, 
                  frameworks, and methodologies to improve my craft and deliver better solutions.
                </p>
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                alt="Team collaboration in modern office" 
                className="rounded-xl shadow-lg"
                data-testid="personal-collaboration-image"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
