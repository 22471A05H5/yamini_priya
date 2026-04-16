import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import { GraduationCap, Target, Sparkles, Heart } from "lucide-react";
import TerminalBio from "@/components/TerminalBio";

const highlights = [
  { icon: Target, title: "Goal-Oriented", desc: "Driven to build impactful software solutions" },
  { icon: Sparkles, title: "Creative Thinker", desc: "Turning complex problems into elegant interfaces" },
  { icon: Heart, title: "Passionate", desc: "Love for clean code and modern technologies" },
];

const education = [
  { year: "2021 – 2025", degree: "B.Tech in Computer Science", school: "XYZ University" },
  { year: "2019 – 2021", degree: "Higher Secondary (PCM)", school: "ABC Senior Secondary School" },
];

const AboutSection = () => (
  <SectionWrapper id="about">
    <SectionHeading title="About Me" subtitle="Get to know me a little better" />

    <div className="grid md:grid-cols-2 gap-12 items-start">
      {/* Bio */}
      <div className="space-y-5">
        <p className="text-muted-foreground leading-relaxed">
          I'm a Full Stack Developer with a deep interest in building scalable web applications.
          I enjoy working across the stack — from designing intuitive UIs to architecting robust backends.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          My career objective is to leverage my skills in a challenging environment where I can contribute
          to meaningful projects, grow as an engineer, and make a real-world impact.
        </p>

        <TerminalBio />

        <div className="grid gap-4 pt-2">
          {highlights.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-4 glass-card-strong glow-hover p-4 rounded-lg">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Icon size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-foreground text-sm">{title}</h4>
                <p className="text-muted-foreground text-sm">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education Timeline */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
          <GraduationCap size={20} className="text-primary" />
          Education
        </h3>
        <div className="relative border-l-2 border-primary/20 pl-6 space-y-8">
          {education.map((edu) => (
            <div key={edu.year} className="relative">
              <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-background" />
              <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                {edu.year}
              </span>
              <h4 className="font-semibold text-foreground mt-2">{edu.degree}</h4>
              <p className="text-sm text-muted-foreground">{edu.school}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </SectionWrapper>
);

export default AboutSection;
