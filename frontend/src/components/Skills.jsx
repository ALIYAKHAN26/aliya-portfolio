import { useEffect, useState } from 'react';
import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiFastapi,
  SiMysql,
  SiGit,
  SiGithub,
  SiNetlify,
} from 'react-icons/si';
import { Code2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';

/**
 * Skills section displaying categorized technical skills with progress indicators.
 * Features animated skill cards and progress bars with tech stack icons.
 */
function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const [progressValues, setProgressValues] = useState({});

  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React', level: 90, icon: SiReact, color: '#61DAFB' },
        { name: 'JavaScript', level: 90, icon: SiJavascript, color: '#F7DF1E' },
        { name: 'HTML5', level: 95, icon: SiHtml5, color: '#E34F26' },
        { name: 'CSS3', level: 85, icon: SiCss3, color: '#1572B6' },
        { name: 'Bootstrap', level: 80, icon: SiBootstrap, color: '#7952B3' },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 80, icon: SiNodedotjs, color: '#339933' },
        { name: 'Express', level: 80, icon: SiExpress, color: '#000000' },
        { name: 'FastAPI', level: 75, icon: SiFastapi, color: '#009688' },
      ],
    },
    {
      title: 'Database',
      skills: [
        { name: 'MongoDB', level: 85, icon: SiMongodb, color: '#47A248' },
        { name: 'MySQL', level: 75, icon: SiMysql, color: '#4479A1' },
      ],
    },
    {
      title: 'Tools',
      skills: [
        { name: 'Git', level: 85, icon: SiGit, color: '#F05032' },
        { name: 'GitHub', level: 90, icon: SiGithub, color: '#181717' },
        { name: 'Netlify', level: 80, icon: SiNetlify, color: '#00C7B7' },
        { name: 'GitHub Copilot', level: 80, icon: Code2, color: '#007ACC' },
      ],
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            // Animate progress bars
            const newProgressValues = {};
            skillCategories.forEach((category) => {
              category.skills.forEach((skill) => {
                newProgressValues[skill.name] = skill.level;
              });
            });
            setTimeout(() => setProgressValues(newProgressValues), 100);
          }
        });
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('skills');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <section id="skills" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Skills & Expertise
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-chart-1 mx-auto rounded-full" />
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={categoryIndex}
                className={`transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${categoryIndex * 100}ms` }}
              >
                <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-xl">{category.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <skill.icon
                              className="w-5 h-5"
                              style={{ color: skill.color }}
                            />
                            <span className="text-sm font-medium">{skill.name}</span>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            {skill.level}%
                          </span>
                        </div>
                        <Progress
                          value={progressValues[skill.name] || 0}
                          className="h-2"
                        />
                      </div>
                    ))}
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

export default Skills;
