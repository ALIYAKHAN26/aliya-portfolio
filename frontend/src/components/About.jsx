import { useEffect, useState } from 'react';
import { Code2, Database, Server, Smartphone } from 'lucide-react';
import { Card, CardContent } from './ui/card';

/**
 * About section showcasing developer introduction, experience summary, and tech stack.
 * Features animated cards with icons, glassmorphism effects, and profile photo from aaa.jpeg.
 */
function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('about');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const highlights = [
    {
      icon: Code2,
      title: 'Frontend Development',
      description: 'Building responsive and interactive user interfaces with React and modern CSS',
    },
    {
      icon: Server,
      title: 'Backend Development',
      description: 'Creating robust APIs and server-side logic with Node.js and Express',
    },
    {
      icon: Database,
      title: 'Database Management',
      description: 'Designing and optimizing MongoDB databases for scalable applications',
    },
    {
      icon: Smartphone,
      title: 'Responsive Design',
      description: 'Ensuring seamless experiences across all devices and screen sizes',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-chart-1 mx-auto rounded-full" />
          </div>

          {/* Introduction */}
          <div className="max-w-3xl mx-auto mb-16">
            <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="flex-shrink-0 hover:scale-105 transition-transform duration-300">
                    <img
                      src="/assets/aaa.jpeg"
                      alt="Aliya Khan"
                      className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-primary/20 shadow-lg shadow-primary/10"
                      loading="lazy"
                    />
                  </div>
                  <div className="text-center md:text-left">
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Passionate Full Stack MERN Developer with hands-on experience in building responsive and secure web applications using modern technologies.
                    </p>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      I specialize in authentication systems, RESTful APIs, and integrating frontend with backend using React, Node.js, Express, and MongoDB.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      Certified Full Stack Developer (83.57%) with strong focus on writing clean, maintainable code and continuously improving technical skills.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className={`transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      <highlight.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="text-lg font-semibold mb-2">{highlight.title}</h4>
                    <p className="text-sm text-muted-foreground">{highlight.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
