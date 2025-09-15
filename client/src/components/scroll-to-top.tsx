import { useEffect } from "react";
import { useLocation } from "wouter";

export function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    // Use requestAnimationFrame to ensure DOM is updated first
    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant' // Use instant instead of smooth for immediate effect
      });
    };

    // Double requestAnimationFrame ensures it runs after content is rendered
    requestAnimationFrame(() => {
      requestAnimationFrame(scrollToTop);
    });
  }, [location]);

  return null;
}