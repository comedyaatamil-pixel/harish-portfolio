import { SiFigma, SiNextdotjs, SiReact, SiTailwindcss, SiMysql } from "react-icons/si";
import { FaHtml5, FaCss3Alt, FaJs } from "react-icons/fa";
import {
  Palette,
  Code2,
  Database,
  Globe,
  Laptop,
} from "lucide-react";
const skills = [
  {
    icon: FaHtml5,
    name: "HTML5",
    level: "Advanced",
  },
  {
    icon: FaCss3Alt,
    name: "CSS3",
    level: "Advanced",
  },
  {
    icon: FaJs,
    name: "JavaScript",
    level: "Intermediate",
  },
  {
    icon: SiReact,
    name: "React.js",
    level: "Advanced",
  },
  {
    icon: SiNextdotjs,
    name: "Next.js",
    level: "Intermediate",
  },
  {
    icon: SiTailwindcss,
    name: "Tailwind CSS",
    level: "Advanced",
  },
  {
    icon: SiFigma,
    name: "Figma",
    level: "Expert",
  },
  {
    icon: SiMysql,
    name: "MySQL",
    level: "Intermediate",
  },
];
export default function Skills() {
  return (
    <section id="skills" className="py-24 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-blue-500 font-semibold">
            MY SKILLS
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Skills & Technologies
          </h2>

          <p className="text-gray-400 mt-4">
            Technologies and tools I use to build modern digital products.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {skills.map((skill) => (
            <div
              key={skill.name}
              className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-[0_0_40px_rgba(59,130,246,0.25)]"
            >
              <skill.icon
                size={42}
                className="text-blue-500 mb-6"
              />

              <h3 className="text-2xl font-bold">
                {skill.name}
              </h3>

              <span className="inline-block mt-5 rounded-full bg-blue-600 px-4 py-2 text-sm">
                {skill.level}
              </span>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}