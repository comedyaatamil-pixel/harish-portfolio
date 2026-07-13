export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-[#050816] text-white"
    >
      <div className="max-w-7xl mx-auto px-8">

        <p className="text-blue-400 text-center font-semibold">
          CONTACT
        </p>

        <h2 className="text-5xl font-bold text-center mt-3 mb-16">
          Let's Work Together
        </h2>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Contact Details */}
         <div className="space-y-4">

            <div className="bg-zinc-900 p-5 rounded-xl">
              <h3 className="text-xl font-semibold">📧 Email</h3>
              <a
                href="mailto:hanaravind95@gmail.com"
                className="text-gray-400 hover:text-blue-400"
              >
                hanaravind95@gmail.com
              </a>
            </div>

            <div className="bg-zinc-900 p-5 rounded-xl">
              <h3 className="text-xl font-semibold">📱 Phone</h3>
              <a
                href="tel:+919789602576"
                className="text-gray-400 hover:text-blue-400"
              >
                +91 9789602576
              </a>
            </div>

            <div className="bg-zinc-900 p-5 rounded-xl">
              <h3 className="text-xl font-semibold">💻 GitHub</h3>
              <a
                href="https://github.com/comedyaatamil-pixel"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400"
              >
                View My Github Profile
              </a>
            </div>

            <div className="bg-zinc-900 p-5 rounded-xl">
              <h3 className="text-xl font-semibold">💼 LinkedIn</h3>
              <a
                href="https://www.linkedin.com/in/harish-v-a44b112bb?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400"
              >
                View My Linkedin Profile
              </a>
            </div>

            <div className="bg-zinc-900 p-5 rounded-xl">
              <h3 className="text-xl font-semibold">🚀 Naukri</h3>
              <a
                href="https://www.naukri.com/mnjuser/profile?id=&altresid"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400"
              >
                View My Naukri Profile
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}