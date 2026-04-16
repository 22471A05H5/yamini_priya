import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import { Download, Briefcase, Code2, Users } from "lucide-react";

const highlights = [
  { icon: Briefcase, label: "Experience", value: "1+ Years" },
  { icon: Code2, label: "Projects", value: "10+" },
  { icon: Users, label: "Collaborations", value: "5+" },
];

const ResumeSection = () => (
  <SectionWrapper id="resume" className="bg-muted/30">
    <SectionHeading title="Resume" subtitle="A quick snapshot of my journey" />

    <div className="max-w-2xl mx-auto text-center">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {highlights.map(({ icon: Icon, label, value }) => (
          <div key={label} className="glass-card-strong glow-hover rounded-xl p-5">
            <Icon size={24} className="mx-auto mb-2 text-primary" />
            <p className="text-xl font-bold text-foreground">{value}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      <p className="text-muted-foreground mb-8 leading-relaxed">
        Aspiring Full Stack Developer with hands-on experience in React, Node.js, and modern databases.
        Skilled at building scalable applications, collaborating in teams, and delivering quality code.
      </p>

      <a
        href="#"
        className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
      >
        <Download size={18} />
        Download Resume
      </a>
    </div>
  </SectionWrapper>
);

export default ResumeSection;
