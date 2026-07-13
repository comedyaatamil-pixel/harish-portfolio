import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-[#0A0A0A] text-white"
    >
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
           <Image
            src="/images/harish1.jpg"
            alt="Harish"
            width={400}
            height={400}
            className="rounded-3xl"
          />

        {/* Right Side */}
        <div>
          <p className="text-blue-400 font-semibold mb-3">
            ABOUT ME
          </p>

          <h2 className="text-5xl font-bold mb-6">
            Designing Experiences,
            <br />
            Building Solutions.
          </h2>

    <p className="text-gray-400 leading-8 mt-6">
  Hi, I'm <span className="text-white font-semibold">Harish</span>, a passionate
  UI/UX Designer, Frontend Developer, Freelancer, and Portfolio Website
  Developer. I create modern websites, premium portfolio websites, responsive
  web applications, and engaging digital experiences that help individuals and
  businesses build a strong online presence.
</p>

          <div className="grid grid-cols-2 gap-6">

            <div className="bg-zinc-900 rounded-xl p-5">
              <h3 className="text-3xl font-bold text-blue-400">10+</h3>
              <p className="text-gray-400 mt-2">
                Projects Completed
              </p>
            </div>

            <div className="bg-zinc-900 rounded-xl p-5">
              <h3 className="text-3xl font-bold text-blue-400">3+</h3>
              <p className="text-gray-400 mt-2">
                Years Learning
              </p>
            </div>

            <div className="bg-zinc-900 rounded-xl p-5">
              <h3 className="text-3xl font-bold text-blue-400">
                UI/UX
              </h3>
              <p className="text-gray-400 mt-2">
                Design Expertise
              </p>
            </div>

            <div className="bg-zinc-900 rounded-xl p-5">
              <h3 className="text-3xl font-bold text-blue-400">
                React
              </h3>
              <p className="text-gray-400 mt-2">
                Frontend Development
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}