import { Link } from "wouter";
import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.id}`} className="block h-full">
      <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer h-full flex flex-col" data-testid={`project-card-${project.id}`}>
        <div className="aspect-video overflow-hidden">
          <img 
            src={project.image} 
            alt={`${project.title} screenshot`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            data-testid={`project-image-${project.id}`}
          />
        </div>
        
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="group-hover:text-primary transition-colors" data-testid={`project-title-${project.id}`}>
                {project.title}
              </CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="outline" data-testid={`project-status-${project.id}`}>
                  {project.status}
                </Badge>
                {project.featured && (
                  <Badge variant="secondary" data-testid={`project-featured-${project.id}`}>
                    Featured
                  </Badge>
                )}
              </div>
            </div>
          </div>
          <CardDescription className="mt-2" data-testid={`project-description-${project.id}`}>
            {project.description}
          </CardDescription>
        </CardHeader>
      
      <CardContent className="flex-1 flex flex-col justify-between">
        <div className="flex flex-wrap gap-2 mb-4" data-testid={`project-technologies-${project.id}`}>
          {project.technologies.map((tech) => (
            <Badge 
              key={tech} 
              variant="outline" 
              className="text-xs"
              data-testid={`project-tech-${tech.toLowerCase()}-${project.id}`}
            >
              {tech}
            </Badge>
          ))}
        </div>
        
        <div className="flex gap-2 text-sm text-muted-foreground">
          {project.liveUrl && (
            <span className="flex items-center gap-1" data-testid={`project-live-${project.id}`}>
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </span>
          )}
          {project.githubUrl && (
            <span className="flex items-center gap-1" data-testid={`project-github-${project.id}`}>
              <Github className="w-4 h-4" />
              Source Code
            </span>
          )}
        </div>
      </CardContent>
    </Card>
    </Link>
  );
}
