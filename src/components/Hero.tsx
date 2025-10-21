import { Github, Linkedin, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePhoto from "@/assets/profile-photo.png";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 hero-gradient opacity-90"></div>
      
      {/* Animated particles/grid effect */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, hsl(var(--primary)) 1px, transparent 0)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>
      
      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center animate-fade-in">
          {/* Left: Text Content */}
          <div className="space-y-6 animate-slide-up">
            <div className="space-y-3">
              <p className="text-primary text-lg font-medium tracking-wide uppercase">Hello, I'm</p>
              <h1 className="text-6xl md:text-7xl font-bold">
                <span className="gradient-text animate-glow">Yash Nalavade</span>
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold text-foreground/90">
                Electronics & Computer Science Student
              </h2>
            </div>
            
            <p className="text-lg text-foreground/70 leading-relaxed max-w-xl">
              Third-year B.Tech student passionate about technology and innovation. 
              Building a strong foundation in both hardware and software to contribute 
              effectively to real-world engineering solutions.
            </p>

            <div className="flex flex-wrap gap-4 pt-6">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-accent hover:glow-neon transition-all duration-500 hover:scale-110 font-semibold text-lg px-8"
                asChild
              >
                <a href="#contact">Get In Touch</a>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-primary/50 hover:bg-primary/10 hover:border-primary hover:glow-primary transition-all duration-500 hover:scale-110 font-semibold text-lg px-8"
                asChild
              >
                <a href="#projects">View Projects</a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-6">
              <a 
                href="https://www.linkedin.com/in/yash-nalavade" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 rounded-lg bg-secondary/50 backdrop-blur-sm border border-primary/20 hover:bg-primary hover:border-primary hover:glow-primary transition-all duration-300 hover:scale-110 group"
              >
                <Linkedin className="w-6 h-6 group-hover:text-primary-foreground" />
              </a>
              <a 
                href="https://github.com/yashnalavade" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 rounded-lg bg-secondary/50 backdrop-blur-sm border border-primary/20 hover:bg-primary hover:border-primary hover:glow-primary transition-all duration-300 hover:scale-110 group"
              >
                <Github className="w-6 h-6 group-hover:text-primary-foreground" />
              </a>
              <a 
                href="https://leetcode.com/yashnalavade" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 rounded-lg bg-secondary/50 backdrop-blur-sm border border-primary/20 hover:bg-accent hover:border-accent hover:glow-accent transition-all duration-300 hover:scale-110 group"
              >
                <Code2 className="w-6 h-6 group-hover:text-accent-foreground" />
              </a>
            </div>
          </div>

          {/* Right: Profile Photo */}
          <div className="flex justify-center md:justify-end animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-primary rounded-full blur-3xl opacity-40 animate-pulse"></div>
              <div className="absolute inset-0 bg-gradient-to-tr from-accent to-primary rounded-full blur-2xl opacity-30 animate-glow"></div>
              <div className="relative w-80 h-80 rounded-full overflow-hidden border-4 border-primary/30 glow-neon hover:border-primary transition-all duration-500 hover:scale-105">
                <img 
                  src={profilePhoto} 
                  alt="Yash Nalavade" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
