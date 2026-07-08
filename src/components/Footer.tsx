import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-10">
    <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-xs text-muted-foreground tracking-wide">
        © {new Date().getFullYear()} Palamuru Harikrishna Goud
      </p>
      <div className="flex items-center gap-5">
        <a href="https://github.com/HarikrishnaGoud821/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
          <Github size={16} />
        </a>
        <a href="https://www.linkedin.com/feed/?trk=guest_homepage-basic_nav-header-signin" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
          <Linkedin size={16} />
        </a>
        <a href="mailto:2411cs010673@mallareddyuniversity.ac.in" className="text-muted-foreground hover:text-foreground transition-colors">
          <Mail size={16} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
