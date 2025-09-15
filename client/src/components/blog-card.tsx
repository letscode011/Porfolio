import { Link } from "wouter";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { BlogPost } from "@/types";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  const formatDate = (date: Date | undefined) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300" data-testid={`blog-card-${post.id}`}>
      <div className="aspect-video overflow-hidden">
        <img 
          src={post.image} 
          alt={`${post.title} cover image`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          data-testid={`blog-image-${post.id}`}
        />
      </div>
      
      <CardHeader>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3" data-testid={`blog-meta-${post.id}`}>
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(post.createdAt)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{post.readTime}</span>
          </div>
        </div>
        
        <CardTitle className="group-hover:text-primary transition-colors" data-testid={`blog-title-${post.id}`}>
          {post.title}
        </CardTitle>
        
        <CardDescription data-testid={`blog-excerpt-${post.id}`}>
          {post.excerpt}
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="flex flex-wrap gap-2 mb-4" data-testid={`blog-tags-${post.id}`}>
          {post.tags.map((tag) => (
            <Badge 
              key={tag} 
              variant="outline" 
              className="text-xs"
              data-testid={`blog-tag-${tag.toLowerCase()}-${post.id}`}
            >
              {tag}
            </Badge>
          ))}
        </div>
        
        <Link 
          href={`/blog/${post.id}`}
          className="inline-flex items-center text-primary hover:text-primary/80 font-medium text-sm group"
          data-testid={`blog-read-more-${post.id}`}
        >
          Read More 
          <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </CardContent>
    </Card>
  );
}
