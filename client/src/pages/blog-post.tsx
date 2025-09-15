import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api";

interface BlogPostProps {
  params: {
    id: string;
  };
}

export default function BlogPost({ params }: BlogPostProps) {
  const { data: post, isLoading, error } = useQuery({
    queryKey: ["/api/blog", params.id],
    queryFn: () => api.blog.getById(params.id),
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
      <div className="min-h-screen pt-16 flex items-center justify-center" data-testid="blog-post-loading">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center" data-testid="blog-post-error">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Post Not Found</h1>
          <p className="text-muted-foreground mb-6">The blog post you're looking for doesn't exist.</p>
          <Button asChild>
            <Link href="/blog">Back to Blog</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      <article className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Navigation */}
          <Button variant="ghost" asChild className="mb-8" data-testid="back-to-blog">
            <Link href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>
          </Button>

          {/* Header */}
          <header className="mb-8">
            <div className="aspect-video overflow-hidden rounded-xl mb-6">
              <img 
                src={post.image} 
                alt={`${post.title} cover image`}
                className="w-full h-full object-cover"
                data-testid="blog-post-image"
              />
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4" data-testid="blog-post-meta">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(post.createdAt)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="blog-post-title">
              {post.title}
            </h1>

            <div className="flex flex-wrap gap-2 mb-6" data-testid="blog-post-tags">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>

            <p className="text-xl text-muted-foreground" data-testid="blog-post-excerpt">
              {post.excerpt}
            </p>
          </header>

          {/* Content */}
          <div 
            className="prose prose-lg dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />') }}
            data-testid="blog-post-content"
          />

          {/* Footer */}
          <footer className="mt-16 pt-8 border-t border-border">
            <div className="flex justify-center">
              <Button asChild data-testid="back-to-blog-footer">
                <Link href="/blog">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to All Posts
                </Link>
              </Button>
            </div>
          </footer>
        </div>
      </article>
    </div>
  );
}
