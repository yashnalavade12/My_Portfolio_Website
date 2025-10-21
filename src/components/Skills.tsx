import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Database, Brain, Globe } from "lucide-react";

const skillCategories = [
  {
    icon: Code,
    title: "Programming",
    color: "primary",
    skills: ["C", "C++", "Java", "Python", "JavaScript"]
  },
  {
    icon: Globe,
    title: "Web Development",
    color: "accent",
    skills: ["HTML", "CSS", "PHP"]
  },
  {
    icon: Brain,
    title: "Data & ML",
    color: "primary",
    skills: ["Machine Learning", "Deep Learning", "Data Visualization", "Feature Engineering"]
  },
  {
    icon: Database,
    title: "Databases",
    color: "accent",
    skills: ["SQL", "MongoDB"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background opacity-30"></div>
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold text-center mb-4">
          Technical <span className="gradient-text">Skills</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          A diverse toolkit for building innovative solutions
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card 
                key={index} 
                className="p-6 card-gradient backdrop-blur-sm border-2 border-primary/20 hover:border-primary/50 hover:glow-primary transition-all duration-500 hover:scale-105 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 rounded-lg ${category.color === 'primary' ? 'bg-primary/20 group-hover:bg-primary group-hover:glow-primary' : 'bg-accent/20 group-hover:bg-accent group-hover:glow-accent'} transition-all duration-300`}>
                    <Icon className={`w-6 h-6 ${category.color === 'primary' ? 'text-primary group-hover:text-primary-foreground' : 'text-accent group-hover:text-accent-foreground'}`} />
                  </div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge 
                      key={skillIndex} 
                      variant="secondary"
                      className="px-3 py-1.5 bg-secondary/50 border border-primary/20 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:glow-primary transition-all duration-300 cursor-default font-medium"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
