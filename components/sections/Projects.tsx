import Image from "next/image";

const projects = [
  {
    title: "LOOMIC TECH Website",
    description:
      "A modern business website built with a clean UI, responsive layout, and premium design.",
    image: "/images/loomic.png",
    live: "https://www.loomictech.in/",
  },
  {
    title: "Village Connect",
    description:
      "A smart platform connecting customers, merchants, and delivery partners in rural areas.",
    image: "/images/vill.png",
    live: "https://psvcollege.makelabs.co.in/",
  },
  {
    title: "Genz Electrician",
    description:
      "A responsive business website designed for RRR Service with a modern interface, service showcase, contact section, and optimized user experience.",
  image: "/images/rrr.png",
    live: "https://genz-electrician.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-blue-500 font-semibold tracking-widest">
            PORTFOLIO
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Featured Projects
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Here are some of my recent projects focused on web development,
            UI/UX design, dashboards, and digital experiences.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500"
            >
              <div className="relative h-60 w-full">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-4 text-gray-400 leading-7">
                  {project.description}
                </p>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center rounded-xl bg-blue-600 px-6 py-3 font-semibold transition-all duration-300 hover:bg-blue-700 hover:scale-105"
                >
                  Live Demo →
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}