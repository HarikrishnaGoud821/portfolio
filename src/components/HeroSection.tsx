import { ArrowDown } from "lucide-react";
import profileImg from "@/assets/profile-light.jpg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-end overflow-hidden pb-12"
    >
      {/* Large watermark text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-display text-[18vw] font-bold text-foreground/[0.03] tracking-tighter whitespace-nowrap">
          PORTFOLIO
        </span>
      </div>

      {/* Vertical label left side */}
      <div className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 hidden md:block">
        <span className="font-body text-xs tracking-[0.3em] text-muted-foreground uppercase [writing-mode:vertical-lr] rotate-180">
          Full Stack Developer
        </span>
      </div>

      {/* Year label */}
      <div className="absolute left-6 md:left-12 bottom-12 hidden md:block">
        <span className="font-body text-xs tracking-widest text-muted-foreground">2024</span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 pt-32">
        <div className="grid md:grid-cols-2 items-end gap-8">
          {/* Left: text */}
          <div className="space-y-8">
            {/* Stats */}
            <div className="flex gap-12 animate-fade-up opacity-0 [animation-delay:0.1s]">
              <div>
                <p className="font-display text-3xl md:text-4xl font-bold">+3</p>
                <p className="text-xs text-muted-foreground mt-1">Projects completed</p>
              </div>
              <div className="border-l border-border pl-12">
                <p className="font-display text-3xl md:text-4xl font-bold">+1</p>
                <p className="text-xs text-muted-foreground mt-1">Internship</p>
              </div>
            </div>

            {/* Big Hello */}
            <div className="animate-fade-up opacity-0 [animation-delay:0.2s]">
              <h1 className="font-display text-[clamp(4rem,12vw,10rem)] font-bold leading-[0.9] tracking-tight text-foreground">
                Hello
              </h1>
              <p className="text-sm md:text-base text-muted-foreground mt-4 flex items-center gap-2">
                <span className="inline-block w-8 h-px bg-foreground" />
                It's Harikrishna, a Full Stack Developer
              </p>
            </div>
          </div>

          {/* Right: profile image */}
          <div className="flex justify-center md:justify-end animate-fade-up opacity-0 [animation-delay:0.3s]">
            <img
              src={profileImg}
              alt="Palamuru Harikrishna Goud"
              width={640}
              height={800}
              className="w-72 md:w-96 h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 right-6 md:right-12 flex items-center gap-2 text-muted-foreground">
        <span className="text-xs tracking-widest">Scroll down</span>
        <ArrowDown size={14} />
      </div>
    </section>
  );
};

export default HeroSection;
