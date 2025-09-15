import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft, ExternalLink, Github, Calendar, Tag, Users, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { api } from "@/lib/api";

interface ProjectDetailProps {
  params: {
    id: string;
  };
}

export default function ProjectDetail({ params }: ProjectDetailProps) {
  const { data: project, isLoading, error } = useQuery({
    queryKey: ["/api/projects", params.id],
    queryFn: () => api.projects.getById(params.id),
  });

  const formatDate = (date: Date | undefined) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center" data-testid="project-detail-loading">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center" data-testid="project-detail-error">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
          <p className="text-muted-foreground mb-6">The project you're looking for doesn't exist.</p>
          <Button asChild>
            <Link href="/projects">Back to Projects</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      <div className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Navigation */}
          <Button variant="ghost" asChild className="mb-8" data-testid="back-to-projects">
            <Link href="/projects">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Projects
            </Link>
          </Button>

          {/* Project Header */}
          <div className="mb-12">
            <div className="aspect-video overflow-hidden rounded-xl mb-8 shadow-2xl">
              <img 
                src={project.image} 
                alt={`${project.title} screenshot`}
                className="w-full h-full object-cover"
                data-testid="project-detail-image"
              />
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="flex items-center gap-3 mb-4">
                  <h1 className="text-4xl md:text-5xl font-bold" data-testid="project-detail-title">
                    {project.title}
                  </h1>
                  <div className="flex gap-2">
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
                
                <p className="text-xl text-muted-foreground leading-relaxed mb-8" data-testid="project-detail-description">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-4 mb-8">
                  {project.liveUrl && (
                    <Button asChild className="group" data-testid={`project-live-${project.id}`}>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                        View Live Site
                      </a>
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button variant="outline" asChild data-testid={`project-github-${project.id}`}>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        View Source Code
                      </a>
                    </Button>
                  )}
                </div>
              </div>

              {/* Project Details Sidebar */}
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Tag className="h-5 w-5" />
                      Project Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-medium mb-3 flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Timeline
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(project.createdAt) || "Project date not available"}
                      </p>
                    </div>
                    
                    <Separator />
                    
                    <div>
                      <h4 className="font-medium mb-3">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2" data-testid={`project-technologies-${project.id}`}>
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
                    </div>
                    
                    <Separator />
                    
                    <div>
                      <h4 className="font-medium mb-3 flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Team Size
                      </h4>
                      <p className="text-sm text-muted-foreground">Solo Developer</p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-3 flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        Project Duration
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {project.status === 'Completed' ? '3-6 months' : 'Ongoing'}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Project Case Study Content */}
          <div className="max-w-4xl">
            <Card>
              <CardHeader>
                <CardTitle>Project Case Study</CardTitle>
                <CardDescription>
                  Detailed breakdown of the development process, challenges, and solutions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">The Challenge</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {getProjectChallenge(project.title)}
                  </p>
                </div>
                
                <Separator />
                
                <div>
                  <h3 className="text-xl font-semibold mb-4">The Solution</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {getProjectSolution(project.title)}
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-muted/50 p-6 rounded-lg">
                      <h4 className="font-medium mb-2">Frontend Approach</h4>
                      <p className="text-sm text-muted-foreground">
                        Built with modern React patterns, utilizing hooks for state management 
                        and implementing responsive design with Tailwind CSS.
                      </p>
                    </div>
                    <div className="bg-muted/50 p-6 rounded-lg">
                      <h4 className="font-medium mb-2">Backend Architecture</h4>
                      <p className="text-sm text-muted-foreground">
                        Designed RESTful API with Node.js and Express, implementing proper 
                        error handling and data validation.
                      </p>
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                <div>
                  <h3 className="text-xl font-semibold mb-4">Key Features</h3>
                  <div className="grid gap-4">
                    {getProjectFeatures(project.title).map((feature, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                        <p className="text-muted-foreground">{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Separator />
                
                <div>
                  <h3 className="text-xl font-semibold mb-4">Lessons Learned</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {getProjectLessons(project.title)}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <Card className="max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4">Interested in Similar Work?</h3>
                <p className="text-muted-foreground mb-6">
                  I'd love to discuss how I can help bring your project ideas to life with the same 
                  attention to detail and technical expertise.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild>
                    <Link href="/contact">Get In Touch</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/projects">View More Projects</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper functions to generate dynamic content based on project
function getProjectChallenge(title: string): string {
  const challenges = {
    "E-Commerce Platform": "The client needed a comprehensive e-commerce solution that could handle complex inventory management, secure payment processing, and provide real-time analytics. The main challenge was creating a system that could scale with business growth while maintaining optimal performance.",
    "Task Management App": "Building a collaborative project management tool required solving real-time synchronization challenges, implementing efficient file sharing capabilities, and creating an intuitive user interface that could handle complex project workflows without becoming overwhelming.",
    "Analytics Dashboard": "The challenge was to create a data visualization platform that could process large datasets in real-time, provide customizable chart options, and deliver meaningful business intelligence insights while maintaining fast query performance."
  };
  return challenges[title as keyof typeof challenges] || "This project presented unique technical challenges that required innovative solutions and careful planning to overcome various constraints and deliver a high-quality result.";
}

function getProjectSolution(title: string): string {
  const solutions = {
    "E-Commerce Platform": "I developed a modular architecture using React for the frontend and Node.js for the backend, implementing microservices for different business domains. The solution includes automated inventory tracking, secure Stripe integration, and a comprehensive admin dashboard with real-time analytics.",
    "Task Management App": "The solution leveraged WebSocket connections for real-time collaboration, implemented a robust file upload system with cloud storage, and created a clean, intuitive interface using modern React patterns. The architecture supports team workflows while maintaining individual productivity features.",
    "Analytics Dashboard": "I built a high-performance dashboard using optimized database queries, implemented caching strategies for frequently accessed data, and created interactive visualizations with Chart.js. The solution includes customizable reporting features and export capabilities."
  };
  return solutions[title as keyof typeof solutions] || "I implemented a comprehensive solution that addressed all requirements through careful architecture design, modern development practices, and thorough testing to ensure reliability and performance.";
}

function getProjectFeatures(title: string): string[] {
  const features = {
    "E-Commerce Platform": [
      "Secure user authentication and account management",
      "Advanced product catalog with search and filtering",
      "Shopping cart and checkout with multiple payment options",
      "Order tracking and management system",
      "Admin dashboard with inventory management",
      "Real-time sales analytics and reporting",
      "Responsive design for mobile and desktop"
    ],
    "Task Management App": [
      "Real-time collaborative task editing and updates",
      "Project timeline and milestone tracking",
      "File upload and sharing capabilities",
      "Team member invitation and role management",
      "Interactive Kanban board interface",
      "Notification system for task updates",
      "Mobile-responsive design for on-the-go access"
    ],
    "Analytics Dashboard": [
      "Interactive data visualizations and charts",
      "Customizable dashboard layouts and widgets",
      "Real-time data processing and updates",
      "Advanced filtering and date range selection",
      "Data export functionality (PDF, CSV)",
      "User role-based access control",
      "Performance optimized for large datasets"
    ]
  };
  return features[title as keyof typeof features] || [
    "Clean, modern user interface design",
    "Responsive layout for all device types",
    "Performance-optimized code architecture",
    "Comprehensive error handling and validation",
    "Accessible design following WCAG guidelines",
    "Thorough testing and quality assurance"
  ];
}

function getProjectLessons(title: string): string {
  const lessons = {
    "E-Commerce Platform": "This project taught me the importance of scalable architecture design and the complexities of handling financial transactions securely. I learned valuable lessons about database optimization for high-traffic applications and the critical nature of comprehensive testing in e-commerce environments.",
    "Task Management App": "Working on this collaborative tool highlighted the challenges of real-time data synchronization and the importance of intuitive UX design in productivity applications. I gained deeper insights into WebSocket implementation and learned how to balance feature richness with performance.",
    "Analytics Dashboard": "This project enhanced my understanding of data visualization best practices and the importance of query optimization for large datasets. I learned how to create meaningful insights from complex data while maintaining fast response times and user-friendly interfaces."
  };
  return lessons[title as keyof typeof lessons] || "This project provided valuable insights into modern development practices and reinforced the importance of thorough planning, iterative development, and continuous user feedback throughout the development process.";
}