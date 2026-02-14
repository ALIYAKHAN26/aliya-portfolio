import { useEffect, useState } from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

/**
 * Certifications section displaying professional certifications and achievements.
 * Features clean card layout with intersection observer animations.
 */
function Certifications() {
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

    const element = document.getElementById('certifications');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const certifications = [
    {
      title: 'Full Stack Development Certification',
      issuer: 'DISHA Computer Institute',
      score: '83.57%',
      tasks: null,
    },
    {
      title: 'Tata Cybersecurity Analyst Job Simulation',
      issuer: 'Forage',
      score: null,
      tasks: [
        'Identity & Access Management (IAM)',
        'IAM Strategy Assessment',
        'Custom IAM Solutions',
        'Platform Integration',
      ],
    },
    {
      title: 'Deloitte Data Analytics Job Simulation',
      issuer: 'Forage',
      score: null,
      tasks: [
        'Data Analysis',
        'Forensic Technology',
      ],
    },
    {
      title: 'AWS Solutions Architecture Job Simulation',
      issuer: 'Forage',
      score: null,
      tasks: [
        'Designing simple and scalable hosting architecture',
      ],
    },
  ];

  return (
    <section id="certifications" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Certifications
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-chart-1 mx-auto rounded-full" />
          </div>

          {/* Certifications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className={`transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 group">
                  <CardHeader>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                        <Award className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2">{cert.title}</CardTitle>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="secondary" className="text-xs">
                            {cert.issuer}
                          </Badge>
                          {cert.score && (
                            <Badge variant="outline" className="text-xs">
                              Score: {cert.score}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  {cert.tasks && (
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">
                        Completed practical tasks in:
                      </p>
                      <ul className="space-y-2">
                        {cert.tasks.map((task, taskIndex) => (
                          <li key={taskIndex} className="flex items-start gap-2 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{task}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  )}
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Certifications;
