import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import type { Testimonial } from "@shared/schema";

export function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { data: testimonials, isLoading } = useQuery({
    queryKey: ["/api/testimonials/featured"],
    queryFn: api.testimonials.getFeatured,
  });

  const nextSlide = () => {
    if (testimonials) {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }
  };

  const prevSlide = () => {
    if (testimonials) {
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    }
  };

  // Auto-advance slides
  useEffect(() => {
    if (!testimonials?.length) return;
    
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [testimonials]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20" data-testid="testimonials-loading">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!testimonials?.length) {
    return null;
  }

  const renderStars = (rating: string) => {
    const numRating = parseInt(rating);
    return (
      <div className="flex items-center space-x-1" data-testid={`rating-${rating}`}>
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < numRating
                ? "text-yellow-400 fill-yellow-400"
                : "text-muted-foreground"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="relative max-w-4xl mx-auto" data-testid="testimonials-carousel">
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="relative h-96 md:h-80">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`absolute inset-0 p-8 md:p-12 transition-all duration-500 transform ${
                  index === currentIndex
                    ? "opacity-100 translate-x-0"
                    : index < currentIndex
                    ? "opacity-0 -translate-x-full"
                    : "opacity-0 translate-x-full"
                }`}
                data-testid={`testimonial-slide-${index}`}
              >
                <div className="flex flex-col items-center text-center h-full justify-center space-y-6">
                  {testimonial.image && (
                    <img
                      src={testimonial.image}
                      alt={`${testimonial.name} profile picture`}
                      className="w-16 h-16 rounded-full object-cover"
                      data-testid={`testimonial-image-${testimonial.id}`}
                    />
                  )}
                  
                  <blockquote className="text-lg md:text-xl text-muted-foreground italic leading-relaxed">
                    "{testimonial.content}"
                  </blockquote>
                  
                  <div className="space-y-3">
                    {renderStars(testimonial.rating || "5")}
                    <div>
                      <div className="font-semibold text-foreground" data-testid={`testimonial-name-${testimonial.id}`}>
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-muted-foreground" data-testid={`testimonial-role-${testimonial.id}`}>
                        {testimonial.role && `${testimonial.role}, `}{testimonial.company}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Navigation Controls */}
      <div className="flex justify-between items-center mt-6">
        <Button
          variant="outline"
          size="icon"
          onClick={prevSlide}
          disabled={testimonials.length <= 1}
          data-testid="testimonials-prev"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        {/* Dots Indicator */}
        <div className="flex space-x-2" data-testid="testimonials-indicators">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentIndex ? "bg-primary" : "bg-muted-foreground/30"
              }`}
              data-testid={`indicator-${index}`}
            />
          ))}
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={nextSlide}
          disabled={testimonials.length <= 1}
          data-testid="testimonials-next"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}