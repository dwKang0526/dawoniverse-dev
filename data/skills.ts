export type SkillLevel = "core" | "experienced" | "familiar";

export type SkillCategory = {
  level: SkillLevel;
  label: string;
  items: string[];
};

export const skills: SkillCategory[] = [
  {
    level: "core",
    label: "Core",
    items: ["Java", "Spring Boot", "MySQL", "Oracle", "AWS"],
  },
  {
    level: "experienced",
    label: "Experienced",
    items: ["MyBatis", "JPA", "Redis", "Jenkins", "Linux", "Docker", "Node.js"],
  },
  {
    level: "familiar",
    label: "Also Worked With",
    items: ["React", "Next.js", "TypeScript", "React Native", "Terraform", "Kubernetes"],
  },
];
