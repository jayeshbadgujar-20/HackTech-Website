import {
  SiFlutter,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const technologies = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "currentColor" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Flutter", icon: SiFlutter, color: "#02569B" },
];

export function TechEcosystemStrip() {
  return (
    <div className="space-y-6">
      <p className="text-center text-[11px] uppercase tracking-[0.22em] text-fg-muted font-medium">
        Modern Engineering Stack Behind HachTech IT &amp; Software
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {technologies.map((tech) => {
          const Icon = tech.icon;
          return (
            <div
              key={tech.name}
              className="luxury-card rounded-2xl px-4 py-5 flex flex-col items-center justify-center gap-2.5 text-center"
            >
              <Icon
                className="w-7 h-7 text-fg-muted"
                style={{ color: tech.color === "currentColor" ? undefined : tech.color }}
                aria-hidden="true"
              />
              <span className="text-xs font-medium tracking-[0.06em] text-fg">
                {tech.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
