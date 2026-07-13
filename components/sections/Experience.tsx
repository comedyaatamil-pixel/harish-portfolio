const timeline = [
  {
    year: "2022 - Present",
    title: "B.E. Computer Science Engineering",
    company: "P.S.V College of Engineering and Technology",
    description:
      "Studying Computer Science Engineering with a focus on web development, UI/UX design, and modern frontend technologies.",
  },
  {
    year: "2025 - Present",
    title: "Freelance Web Designer & Frontend Developer",
    company: "Self-Employed",
    description:
      "Working with clients to design and develop responsive business websites, portfolio websites, landing pages, and modern user interfaces using Next.js, React, Tailwind CSS, and Figma.",
  },
  {
    year: "2025 - Present",
    title: "Freelance Graphic Designer",
    company: "Self-Employed",
    description:
      "Creating YouTube thumbnails, posters, logos, and social media designs for businesses and content creators using Canva and Figma.",
  },
  {
    year: "2026 - Present",
    title: "Building Digital Products",
    company: "Personal & Client Projects",
    description:
      "Developing real-world projects including RRR Service, LOOMIC TECH, Village Connect, Jothi Koodai, and a personal portfolio while continuously improving design and development skills.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 bg-[#0A0A0A] text-white"
    >
      <div className="max-w-5xl mx-auto px-8">
        <p className="text-blue-400 text-center font-semibold">
          EXPERIENCE
        </p>

        <h2 className="text-5xl font-bold text-center mt-3 mb-16">
          My Journey
        </h2>

        <div className="space-y-8">
          {timeline.map((item) => (
            <div
              key={item.year + item.title}
              className="bg-zinc-900 rounded-2xl p-6 border-l-4 border-blue-500"
            >
              <span className="text-blue-400 font-semibold">
                {item.year}
              </span>

              <h3 className="text-2xl font-bold mt-2">
                {item.title}
              </h3>

              <p className="text-gray-400 mb-3">
                {item.company}
              </p>

              <p className="text-gray-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}