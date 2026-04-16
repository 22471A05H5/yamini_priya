import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import { motion } from "framer-motion";
import { Code2, Globe, Server, Database } from "lucide-react";

const categories = [
  {
    icon: Code2,
    title: "Programming",
    skills: [
      { name: "C", level: 75 },
      { name: "Java", level: 80 },
      { name: "Python", level: 85 },
    ],
  },
  {
    icon: Globe,
    title: "Web Development",
    skills: [
      { name: "HTML & CSS", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "React", level: 82 },
      { name: "Angular", level: 70 },
    ],
  },
  {
    icon: Server,
    title: "Backend",
    skills: [{ name: "Node.js", level: 78 }],
  },
  {
    icon: Database,
    title: "Databases",
    skills: [
      { name: "MySQL", level: 80 },
      { name: "MongoDB", level: 75 },
      { name: "Firebase", level: 70 },
    ],
  },
];

const SkillsSection = () => (
  <SectionWrapper id="skills" className="bg-muted/30">
    <SectionHeading title="My Skills" subtitle="Technologies I work with" />

    <div className="grid sm:grid-cols-2 gap-6">
      {categories.map(({ icon: Icon, title, skills }, catIdx) => (
        <div
          key={title}
          className="glass-card-strong glow-hover rounded-xl p-6"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
              <Icon size={22} />
            </div>
            <h3 className="font-semibold text-foreground">{title}</h3>
          </div>
          <div className="space-y-4">
            {skills.map((skill, i) => (
              <div key={skill.name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium text-foreground">{skill.name}</span>
                  <span className="text-muted-foreground">{skill.level}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: catIdx * 0.1 + i * 0.1 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </SectionWrapper>
);

export default SkillsSection;
