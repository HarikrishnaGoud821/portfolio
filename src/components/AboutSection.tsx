import { GraduationCap, Calendar, Briefcase, Code } from "lucide-react";

const highlights = [
  { icon: GraduationCap, label: "B.Tech CSE", desc: "Malla Reddy University" },
  { icon: Calendar, label: "2024 – 2028", desc: "2nd Year, 2nd Semester" },
  { icon: Briefcase, label: "Internship", desc: "Current Experience" },
  { icon: Code, label: "Full Stack", desc: "Web Development" },
];

const AboutSection = () => (
  <section id="about" className="section-padding editorial-border">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-12 gap-12">
        {/* Label */}
        <div className="md:col-span-3">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">01</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            About Me
          </h2>
        </div>

        {/* Content */}
        <div className="md:col-span-9 space-y-8">
          <p className="text-muted-foreground leading-relaxed max-w-2xl">
            I'm <span className="text-foreground font-medium">Palamuru Harikrishna Goud</span>, a B.Tech Computer Science Engineering student at Malla Reddy University. Currently in my 2nd year, I'm deeply passionate about coding and building real-world applications that solve meaningful problems.
          </p>
          <p className="text-muted-foreground leading-relaxed max-w-2xl">
            I'm actively exploring full stack development with React, Angular, and Django. My goal is to become a proficient developer who creates impactful digital solutions. I also have ongoing internship experience in professional software development.
          </p>

          {/* Highlight grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
            {highlights.map((h) => (
              <div key={h.label} className="border border-border rounded-lg p-5 hover:bg-card transition-colors group">
                <h.icon size={22} className="text-foreground mb-3 group-hover:scale-110 transition-transform" />
                <p className="font-display font-semibold text-sm">{h.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
