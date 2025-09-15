import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/hero-section";
import { ProjectCard } from "@/components/project-card";
import { BlogCard } from "@/components/blog-card";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

export default function Home() {
  const { data: featuredProjects, isLoading: projectsLoading } = useQuery({
    queryKey: ["/api/projects/featured"],
    queryFn: api.projects.getFeatured,
  });

  const { data: featuredBlogPosts, isLoading: blogLoading } = useQuery({
    queryKey: ["/api/blog/featured"],
    queryFn: api.blog.getFeatured,
  });

  return (
    <div className="min-h-screen">
      <HeroSection />
      
      {/* Featured Projects Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="featured-projects-title">
              Featured Projects
            </h2>
            <p className="text-xl text-muted-foreground">
              Each project is unique with its own set of challenges. I treat each one with respect and dedication.
            </p>
          </div>

          {projectsLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-card rounded-lg p-6 animate-pulse" data-testid={`project-skeleton-${i}`}>
                  <div className="aspect-video bg-muted rounded-lg mb-4"></div>
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-3 bg-muted rounded w-3/4"></div>
                </div>
              ))}
            </div>
          ) : featuredProjects?.length ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="featured-projects-grid">
                {featuredProjects.slice(0, 3).map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
              <div className="text-center mt-12">
                <Button asChild data-testid="view-all-projects">
                  <Link href="/projects">
                    View All Projects
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center py-12" data-testid="no-featured-projects">
              <p className="text-muted-foreground">No featured projects available.</p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Blog Posts Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="featured-blog-title">
              Latest Blog Posts
            </h2>
            <p className="text-xl text-muted-foreground">
              Sharing knowledge and insights from my development journey
            </p>
          </div>

          {blogLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-card rounded-lg p-6 animate-pulse" data-testid={`blog-skeleton-${i}`}>
                  <div className="aspect-video bg-muted rounded-lg mb-4"></div>
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-3 bg-muted rounded w-3/4"></div>
                </div>
              ))}
            </div>
          ) : featuredBlogPosts?.length ? (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="featured-blog-grid">
                {featuredBlogPosts.slice(0, 3).map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
              <div className="text-center mt-12">
                <Button asChild data-testid="view-all-posts">
                  <Link href="/blog">
                    View All Posts
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center py-12" data-testid="no-featured-blog">
              <p className="text-muted-foreground">No featured blog posts available.</p>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
