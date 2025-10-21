import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 px-6 bg-secondary/20 backdrop-blur-sm border-t-2 border-primary/20">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-foreground/60 flex items-center justify-center gap-2">
          Made with <Heart className="w-4 h-4 text-accent fill-accent animate-pulse" /> by <span className="gradient-text font-semibold">Yash Nalavade</span>
        </p>
        <p className="text-sm text-foreground/50 mt-2">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
