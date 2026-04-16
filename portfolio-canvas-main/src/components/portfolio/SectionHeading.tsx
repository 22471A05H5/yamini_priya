interface SectionHeadingProps {
  title: string;
  subtitle: string;
}

const SectionHeading = ({ title, subtitle }: SectionHeadingProps) => (
  <div className="text-center mb-14">
    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">{title}</h2>
    <p className="text-muted-foreground max-w-lg mx-auto">{subtitle}</p>
    <div className="mt-4 mx-auto w-20 h-1 rounded-full bg-gradient-to-r from-primary to-accent" />
  </div>
);

export default SectionHeading;
