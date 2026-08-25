import "./skillsCardProps.css";

interface SkillsCardProps {
  children: React.ReactNode;
  className?: string;
}

function SkillsProps({ children, className }: SkillsCardProps) {
  return (
    <div className={`skills-card ${className ?? ""}`}>
      {children}
    </div>
  );
}

export default SkillsProps;