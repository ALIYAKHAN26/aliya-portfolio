import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

/**
 * Hero section with animated introduction, call-to-action buttons, and gradient background.
 * Features smooth scroll navigation and animated elements.
 */
function Hero() {
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-chart-1/5" />
      
      {/* Animated circles */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-chart-1/10 rounded-full blur-3xl animate-pulse-slower" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-hero">
          {/* Premium Name */}
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold mb-10 tracking-wide">
            <span className="inline-block pb-3 border-b-2 border-primary">
              Aliya Khan
            </span>
          </h1>

          {/* Title */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-10 text-foreground">
            Full Stack MERN Developer
          </h2>

          {/* Description */}
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-14 max-w-2xl mx-auto leading-relaxed">
            Building secure and responsive web applications using MongoDB, Express, React, and Node.js. Focused on developing authentication systems, REST APIs, and clean user interfaces.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              onClick={() => scrollToSection('#projects')}
              className="group w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground transition-colors duration-300"
            >
              View Projects
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('#contact')}
              className="w-full sm:w-auto border-2 hover:bg-primary/10 transition-colors duration-300"
            >
              Contact Me
            </Button>
          </div>

          {/* Scroll indicator */}
          <div className="mt-20">
            <div className="inline-block animate-bounce-slow">
              <div className="w-6 h-10 border-2 border-muted-foreground rounded-full p-1">
                <div className="w-1.5 h-3 bg-muted-foreground rounded-full mx-auto animate-scroll-indicator" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
