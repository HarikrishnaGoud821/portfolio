import { Github, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Online Musical Instrument Store",
    desc: "E-commerce platform for musical instruments with product catalog, search, and shopping cart.",
    tags: ["HTML", "CSS", "JavaScript"],
    year: "2024",
  },
  {
    title: "My Locker",
    desc: "Secure document storage with User/Admin login, Email OTP authentication, and admin dashboard.",
    tags: ["React", "Django", "Auth"],
    year: "2025",
  },
  {
    title: "Stock Price Prediction",
    desc: "AI/ML-based stock price prediction using data analysis. Currently in development.",
    tags: ["Python", "AI/ML", "Data Science"],
    year: "Ongoing",
    ongoing: true,
  },
];

const ProjectsSection = () => (
  <section id="projects" className="section-padding editorial-border">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-12 gap-12">
        <div className="md:col-span-3">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">04</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">Portfolio</h2>
        </div>

        <div className="md:col-span-9">
          <div className="space-y-0">
            {projects.map((p, i) => (
              <a
                key={p.title}
                href="https://github.com/HarikrishnaGoud821/"
                target="_blank"
                rel="noopener noreferrer"
                className="group block border-b border-border py-8 first:pt-0 last:border-b-0 hover:pl-4 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs text-muted-foreground font-body">
                        0{i + 1}
                      </span>
                      <h3 className="font-display text-xl md:text-2xl font-semibold group-hover:text-muted-foreground transition-colors">
                        {p.title}
                      </h3>
                      {p.ongoing && (
                        <span className="text-[10px] uppercase tracking-widest border border-border px-2 py-0.5 rounded-full text-muted-foreground">
                          In Progress
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground max-w-lg">{p.desc}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {p.tags.map((t) => (
                        <span key={t} className="text-xs text-muted-foreground">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-muted-foreground hidden md:block">{p.year}</span>
                    <ArrowUpRight size={18} className="text-muted-foreground group-hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              </a>
            ))}
          </div>

          <a
            href="https://github.com/HarikrishnaGoud821/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-8 text-sm font-medium text-foreground underline underline-offset-4 decoration-muted-foreground/40 hover:decoration-foreground transition-colors"
          >
            <Github size={16} /> View all on GitHub ↗
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default ProjectsSection;
