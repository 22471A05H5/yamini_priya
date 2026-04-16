import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import { Award, Trophy, Medal } from "lucide-react";
import { motion } from "framer-motion";

const achievements = [
  { icon: Trophy, title: "Hackathon Winner", desc: "1st Place – XYZ National Hackathon 2024", color: "text-yellow-500" },
  { icon: Award, title: "AWS Cloud Practitioner", desc: "Amazon Web Services Certification", color: "text-primary" },
  { icon: Medal, title: "Dean's List", desc: "Consistent academic excellence — Top 5% of class", color: "text-accent" },
  { icon: Award, title: "React Developer Cert", desc: "Meta Front-End Developer Professional Certificate", color: "text-primary" },
];

const AchievementsSection = () => (
  <SectionWrapper id="achievements">
    <SectionHeading title="Achievements" subtitle="Certifications & milestones" />

    <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
      {achievements.map((item, i) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="glass-card-strong glow-hover rounded-xl p-5 flex items-start gap-4"
        >
          <div className={`p-2.5 rounded-lg bg-muted ${item.color}`}>
            <item.icon size={22} />
          </div>
          <div>
            <h4 className="font-semibold text-foreground">{item.title}</h4>
            <p className="text-sm text-muted-foreground">{item.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default AchievementsSection;
