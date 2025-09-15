import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Experience } from "@/types";

export function Timeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { data: experiences, isLoading } = useQuery({
    queryKey: ["/api/experiences"],
    queryFn: api.experiences.getAll,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-slide-up");
          }
        });
      },
      { threshold: 0.2 }
    );

    const timelineItems = timelineRef.current?.querySelectorAll(".timeline-item");
    timelineItems?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [experiences]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20" data-testid="timeline-loading">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!experiences?.length) {
    return (
      <div className="text-center py-20" data-testid="timeline-empty">
        <p className="text-muted-foreground">No work experience found.</p>
      </div>
    );
  }

  return (
    <div className="relative" ref={timelineRef} data-testid="timeline">
      {/* Timeline line */}
      <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-border"></div>
      
      <div className="space-y-12">
        {experiences.map((experience, index) => (
          <TimelineItem
            key={experience.id}
            experience={experience}
            isEven={index % 2 === 0}
          />
        ))}
      </div>
    </div>
  );
}

interface TimelineItemProps {
  experience: Experience;
  isEven: boolean;
}

function TimelineItem({ experience, isEven }: TimelineItemProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long' 
    });
  };

  const getDateRange = () => {
    const start = formatDate(experience.startDate);
    const end = experience.endDate ? formatDate(experience.endDate) : "Present";
    return `${start} - ${end}`;
  };

  return (
    <div 
      className={`timeline-item relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-8 items-center ${
        isEven ? '' : 'md:text-right'
      }`}
      data-testid={`timeline-item-${experience.id}`}
    >
      <div className={isEven ? "md:text-right md:pr-8" : "md:pl-8 md:order-2"}>
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow">
          <div className="text-sm text-muted-foreground mb-2" data-testid={`timeline-date-${experience.id}`}>
            {getDateRange()}
            {experience.current && (
              <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs bg-secondary/10 text-secondary">
                Current
              </span>
            )}
          </div>
          <h3 className="text-xl font-semibold mb-2" data-testid={`timeline-title-${experience.id}`}>
            {experience.title}
          </h3>
          <div className="text-primary font-medium mb-3" data-testid={`timeline-company-${experience.id}`}>
            {experience.company}
            {experience.location && (
              <span className="text-muted-foreground font-normal"> • {experience.location}</span>
            )}
          </div>
          <p className="text-muted-foreground" data-testid={`timeline-description-${experience.id}`}>
            {experience.description}
          </p>
        </div>
      </div>
      {!isEven && <div className="hidden md:block"></div>}
    </div>
  );
}
