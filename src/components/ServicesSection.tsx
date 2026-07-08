import { Layout, Server, Palette } from "lucide-react";

const services = [
  {
    icon: Layout,
    title: "Frontend Development",
    desc: "Building responsive, pixel-perfect web interfaces using React, Angular, and modern CSS.",
  },
  {
    icon: Server,
    title: "Backend Development",
    desc: "Developing robust backend systems and RESTful APIs with Django.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "Creating user-friendly interfaces with clean, intuitive layouts.",
  },
];

const ServicesSection = () => (
  <section id="services" className="section-padding editorial-border">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-12 gap-12">
        <div className="md:col-span-3">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">02</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">Services</h2>
        </div>

        <div className="md:col-span-9">
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((s) => (
              <div
                key={s.title}
                className="border border-border rounded-lg p-8 hover:bg-card transition-all group"
              >
                <s.icon size={28} className="text-foreground mb-5 group-hover:scale-110 transition-transform" />
                <h3 className="font-display font-semibold text-lg mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ServicesSection;
