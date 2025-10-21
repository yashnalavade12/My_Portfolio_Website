import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wine, TrendingUp, Keyboard, Bot, Database, Ruler } from "lucide-react";

const projects = [
  {
    icon: Wine,
    title: "Wine Quality Predictor using ML",
    description: "Implemented a wine quality prediction model using Linear and Logistic Regression on the UCI dataset with data pre-processing, feature engineering, and visualization.",
    tags: ["Machine Learning", "Python", "Regression", "Data Visualization"]
  },
  {
    icon: TrendingUp,
    title: "Gold Price Prediction using ML",
    description: "Built a regression model on Google Colab with comprehensive data visualization and feature engineering for performance evaluation.",
    tags: ["Machine Learning", "Google Colab", "Regression", "Feature Engineering"]
  },
  {
    icon: Keyboard,
    title: "Keyboard Interface using Arduino",
    description: "Designed gesture-controlled and matrix keypad interfaces with Arduino for enhanced HCI, exploring assistive tech and secure device control use-cases.",
    tags: ["Arduino", "Hardware", "HCI", "Embedded Systems"]
  },
  {
    icon: Bot,
    title: "Educational Chatbot",
    description: "Built a chatbot using Python and Streamlit that answers 15 predefined AI/ML questions with fuzzy matching, deployed on Streamlit Cloud.",
    tags: ["Python", "Streamlit", "NLP", "Cloud Deployment"]
  },
  {
    icon: Database,
    title: "Pharmacy Management System",
    description: "PHP, MySQL, HTML/CSS application to automate sales, inventory, and role-based access for admin, pharmacist, and cashier roles.",
    tags: ["PHP", "MySQL", "DBMS", "Web Development"]
  },
  {
    icon: Ruler,
    title: "Ultrasonic Distance Sensor",
    description: "Implemented distance measurement using an ultrasonic sensor on Arduino with embedded code development and comprehensive testing.",
    tags: ["Arduino", "Sensors", "Embedded C", "Hardware"]
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-accent/5 to-background opacity-30"></div>
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold text-center mb-4">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Hands-on experience in machine learning, embedded systems, and full-stack development
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <Card 
                key={index} 
                className="p-6 card-gradient backdrop-blur-sm border-2 border-primary/20 hover:border-accent/50 hover:glow-accent transition-all duration-500 hover:scale-105 hover:-rotate-1 group flex flex-col"
              >
                <div className="mb-4">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 inline-block group-hover:glow-neon transition-all duration-500">
                    <Icon className="w-8 h-8 text-primary group-hover:text-accent transition-colors duration-300" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:gradient-text transition-all duration-300">
                  {project.title}
                </h3>
                <p className="text-foreground/70 mb-4 flex-grow text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge 
                      key={tagIndex} 
                      variant="outline"
                      className="text-xs border-primary/30 hover:bg-primary/20 hover:border-primary transition-all duration-300"
                    >
                      {tag}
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

export default Projects;
