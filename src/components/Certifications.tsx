import { Card } from "@/components/ui/card";
import { Award } from "lucide-react";

const certifications = [
  {
    title: "Introduction to Advanced AI",
    issuer: "IBM",
    type: "AI/ML"
  },
  {
    title: "Production in AI",
    issuer: "IBM",
    type: "AI/ML"
  },
  {
    title: "ML Problem Solving",
    issuer: "SAKEC",
    type: "Machine Learning"
  },
  {
    title: "Build on Blockchain",
    issuer: "SUI",
    type: "Blockchain"
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background opacity-30"></div>
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold text-center mb-4">
          <span className="gradient-text">Certifications</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Continuous learning and skill development
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <Card 
              key={index} 
              className="p-6 card-gradient backdrop-blur-sm border-2 border-accent/20 hover:border-accent/50 hover:glow-accent transition-all duration-500 hover:scale-105 group"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-gradient-to-br from-accent/20 to-primary/20 group-hover:bg-accent group-hover:glow-accent transition-all duration-300">
                  <Award className="w-6 h-6 text-accent group-hover:text-accent-foreground" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-lg font-semibold mb-1 group-hover:text-accent transition-colors duration-300">
                    {cert.title}
                  </h3>
                  <p className="text-foreground/70 text-sm mb-2">{cert.issuer}</p>
                  <span className="inline-block px-3 py-1 bg-secondary/50 border border-accent/30 rounded-full text-xs font-medium hover:bg-accent/20 transition-colors duration-300">
                    {cert.type}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
