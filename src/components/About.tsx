import { GraduationCap, BookOpen } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background opacity-50"></div>
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold text-center mb-4">
          About <span className="gradient-text">Me</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          A passionate learner exploring the intersection of electronics and computer science
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-8 card-gradient backdrop-blur-sm border-2 border-primary/20 hover:border-primary/50 hover:glow-primary transition-all duration-500 hover:scale-105 group">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-primary/20 group-hover:bg-primary group-hover:glow-primary transition-all duration-300">
                <GraduationCap className="w-8 h-8 text-primary group-hover:text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-2">B.Tech</h3>
                <p className="text-lg font-medium text-primary mb-1">Electronics and Computer Science</p>
                <p className="text-muted-foreground">Shah & Anchor Kutchhi Engineering College, Chembur</p>
                <p className="text-sm text-muted-foreground mt-2">2023 - 2027</p>
              </div>
            </div>
          </Card>

          <Card className="p-8 card-gradient backdrop-blur-sm border-2 border-accent/20 hover:border-accent/50 hover:glow-accent transition-all duration-500 hover:scale-105 group">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-accent/20 group-hover:bg-accent group-hover:glow-accent transition-all duration-300">
                <BookOpen className="w-8 h-8 text-accent group-hover:text-accent-foreground" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-2">Junior College</h3>
                <p className="text-lg font-medium text-accent mb-1">Science Stream</p>
                <p className="text-muted-foreground">Kirti M. Doongursee College, Dadar</p>
                <p className="text-sm text-muted-foreground mt-2">2021 - 2023</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="mt-12 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-8 border-2 border-primary/20 backdrop-blur-sm glow-primary">
          <h3 className="text-2xl font-semibold mb-6 text-center gradient-text">Beyond Academics</h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="space-y-2">
              <p className="text-lg font-medium">🎨 Creative</p>
              <p className="text-muted-foreground">Drawing & Singing</p>
            </div>
            <div className="space-y-2">
              <p className="text-lg font-medium">⚽ Active</p>
              <p className="text-muted-foreground">Sports Enthusiast</p>
            </div>
            <div className="space-y-2">
              <p className="text-lg font-medium">🌍 Explorer</p>
              <p className="text-muted-foreground">Travel & Nature</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
