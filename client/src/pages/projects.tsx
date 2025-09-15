import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api";
import { Search } from "lucide-react";

const filters = ["All", "React", "Node.js", "TypeScript", "Python", "AWS"];

export default function Projects() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const { data: projects, isLoading } = useQuery({
    queryKey: ["/api/projects"],
    queryFn: api.projects.getAll,
  });

  const filteredProjects = projects?.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = selectedFilter === "All" || 
                         project.technologies.includes(selectedFilter);

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="projects-title">
              Projects
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="projects-description">
              Each website project is unique with its own set of challenges. I treat each one with the same approach, 
              respect and dedication. I believe in transparency and honesty. This underlines everything I do.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="mb-12">
            <div className="relative max-w-md mx-auto mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="projects-search"
              />
            </div>
            
            <div className="flex flex-wrap justify-center gap-2" data-testid="projects-filters">
              {filters.map((filter) => (
                <Button
                  key={filter}
                  variant={selectedFilter === filter ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedFilter(filter)}
                  data-testid={`filter-${filter.toLowerCase()}`}
                >
                  {filter}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="projects-loading">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-card rounded-lg p-6 animate-pulse">
                  <div className="aspect-video bg-muted rounded-lg mb-4"></div>
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-3 bg-muted rounded w-3/4"></div>
                </div>
              ))}
            </div>
          ) : filteredProjects?.length ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="projects-grid">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12" data-testid="no-projects">
              <p className="text-muted-foreground">
                {searchTerm || selectedFilter !== "All" 
                  ? "No projects found matching your criteria." 
                  : "No projects available."
                }
              </p>
              {(searchTerm || selectedFilter !== "All") && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedFilter("All");
                  }}
                  className="mt-4"
                  data-testid="clear-filters"
                >
                  Clear Filters
                </Button>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
