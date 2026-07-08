const skills = [
  { name: "HTML", level: 90 },
  { name: "CSS", level: 85 },
  { name: "JavaScript", level: 80 },
  { name: "React", level: 75 },
  { name: "Angular", level: 65 },
  { name: "Django", level: 70 },
  { name: "UI Design", level: 60 },
];

const SkillsSection = () => (
  <section id="skills" className="section-padding editorial-border">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-12 gap-12">
        <div className="md:col-span-3">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">03</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">Skills</h2>
        </div>

        <div className="md:col-span-9">
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 max-w-2xl">
            {skills.map((s) => (
              <div key={s.name}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">{s.name}</span>
                  <span className="text-xs text-muted-foreground">{s.level}%</span>
                </div>
                <div className="h-1 rounded-full bg-border overflow-hidden">
                  <div
                    className="h-full rounded-full bg-foreground transition-all duration-1000"
                    style={{ width: `${s.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default SkillsSection;
