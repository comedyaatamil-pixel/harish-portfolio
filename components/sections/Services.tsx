import {
  Globe,
  Palette,
  MonitorSmartphone,
  ImageIcon,
  PenTool,
  Rocket,
} from "lucide-react";
const services = [
  {
    icon: Globe,
    title: "Business Website",
    description:
      "Professional websites for startups, businesses, and organizations.",
  },
  {
    icon: Globe,
    title: "Portfolio Website",
    description:
      "Modern personal portfolio websites for students, freelancers, and professionals.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Clean, modern, and user-friendly interfaces designed in Figma.",
  },
  {
    icon: MonitorSmartphone,
    title: "Landing Page Design",
    description:
      "High-converting landing pages for products, services, and marketing campaigns.",
  },
  {
    icon: ImageIcon,
    title: "YouTube Thumbnail Design",
    description:
      "Creative thumbnails designed to improve clicks and engagement.",
  },
  {
    icon: PenTool,
    title: "Logo & Brand Identity",
    description:
      "Minimal, memorable logos and branding for businesses and creators.",
  },
  {
    icon: Globe,
    title: "E-commerce Website",
    description:
      "Responsive online stores with modern design and a smooth shopping experience.",
  },
  {
    icon: Rocket,
    title: "Website Optimization",
    description:
      "Improve speed, SEO, responsiveness, and overall website performance.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 bg-[#0A0A0A] text-white"
    >
      <div className="max-w-7xl mx-auto px-8">

        <p className="text-blue-400 text-center font-semibold">
          SERVICES
        </p>

        <h2 className="text-5xl font-bold text-center mt-3 mb-14">
          What I Can Do
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service) => (
            <div
              key={service.title}
              className="bg-zinc-900 rounded-2xl p-8 hover:border hover:border-blue-500 transition-all"
            >
              <service.icon
                className="text-blue-500 mb-6"
                size={40}
              />

              <h3 className="text-2xl font-semibold mb-4">
                {service.title}
              </h3>

              <p className="text-gray-400">
                {service.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}