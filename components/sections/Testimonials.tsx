const testimonials = [
  {
    name: "Tamil Selvam",
    role: "Business Owner",
    review:
      "Harish delivered a modern, responsive website with excellent attention to detail. Highly recommended!",
  },
  {
    name: "Arun Kumar",
    role: "Startup Founder",
    review:
      "Professional communication and clean UI/UX design. The project was completed on time.",
  },
  {
    name: "Jeshwa",
    role: "Content Creator",
    review:
      "The portfolio and thumbnails exceeded my expectations. Great experience working together.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 text-white"
    >
      <div className="max-w-7xl mx-auto px-8">

        <p className="text-blue-400 text-center font-semibold">
          TESTIMONIALS
        </p>

        <h2 className="text-5xl font-bold text-center mt-3 mb-16">
          What Clients Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item) => (
            <div
              key={item.name + item.role}
              className="rounded-2xl bg-zinc-900 border border-zinc-800 p-8 hover:border-blue-500 transition"
            >
              <p className="text-gray-300 leading-8">
                "{item.review}"
              </p>

              <div className="mt-8">
                <h3 className="font-bold text-xl">
                  {item.name}
                </h3>

                <p className="text-gray-400">
                  {item.role}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}