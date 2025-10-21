import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Linkedin, Github, Code2 } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 opacity-50"></div>
      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold text-center mb-4">
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Let's connect! Feel free to reach out for collaborations, opportunities, or just a friendly chat.
        </p>

        <Card className="p-8 md:p-12 card-gradient backdrop-blur-sm border-2 border-primary/30 glow-primary">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Email */}
            <a 
              href="mailto:ynalawade1285@gmail.com"
              className="flex items-center gap-4 p-5 rounded-xl bg-secondary/50 backdrop-blur-sm border-2 border-primary/20 hover:border-primary hover:bg-primary/10 hover:glow-primary transition-all duration-500 hover:scale-105 group"
            >
              <div className="p-3 rounded-lg bg-primary/20 group-hover:bg-primary group-hover:glow-primary transition-all duration-300">
                <Mail className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">ynalawade1285@gmail.com</p>
              </div>
            </a>

            {/* Phone */}
            <a 
              href="tel:+918898176770"
              className="flex items-center gap-4 p-5 rounded-xl bg-secondary/50 backdrop-blur-sm border-2 border-accent/20 hover:border-accent hover:bg-accent/10 hover:glow-accent transition-all duration-500 hover:scale-105 group"
            >
              <div className="p-3 rounded-lg bg-accent/20 group-hover:bg-accent group-hover:glow-accent transition-all duration-300">
                <Phone className="w-6 h-6 text-accent group-hover:text-accent-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium">+91 8898176770</p>
              </div>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 pt-8 border-t border-border">
            <p className="text-center text-muted-foreground mb-6">Connect with me on</p>
            <div className="flex justify-center gap-4">
              <Button
                variant="outline"
                size="lg"
                className="flex items-center gap-2 border-2 border-primary/30 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:glow-primary transition-all duration-500 font-semibold"
                asChild
              >
                <a href="https://www.linkedin.com/in/yash-nalavade" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-5 h-5" />
                  LinkedIn
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="flex items-center gap-2 border-2 border-primary/30 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:glow-primary transition-all duration-500 font-semibold"
                asChild
              >
                <a href="https://github.com/yashnalavade" target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5" />
                  GitHub
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="flex items-center gap-2 border-2 border-accent/30 hover:bg-accent hover:text-accent-foreground hover:border-accent hover:glow-accent transition-all duration-500 font-semibold"
                asChild
              >
                <a href="https://leetcode.com/yashnalavade" target="_blank" rel="noopener noreferrer">
                  <Code2 className="w-5 h-5" />
                  LeetCode
                </a>
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
