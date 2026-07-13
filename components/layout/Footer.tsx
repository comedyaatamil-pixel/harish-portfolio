import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 text-white py-10">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-10">

          {/* About */}

          <div>
            <h2 className="text-2xl font-bold text-blue-500">
              Harish
            </h2>

            <p className="text-gray-400 mt-4 leading-7">
              Frontend Developer, UI/UX Designer, and Freelancer
              specializing in modern websites and digital experiences.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-xl font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h3 className="text-xl font-semibold mb-4">
              Connect
            </h3>

            <div className="flex gap-5 text-3xl">

              <a
                href="mailto:hanaravind95@gmail.com"
                className="hover:text-blue-500"
              >
                <MdEmail />
              </a>

              <a
                href="https://github.com/comedyaatamil-pixel"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-500"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/harish-v-a44b112bb?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-500"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://wa.me/919789602576"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green-500"
              >
                <FaWhatsapp />
              </a>

            </div>
          </div>

        </div>

        <div className="border-t border-zinc-800 mt-10 pt-6 text-center text-gray-500">
          © {new Date().getFullYear()} Harish. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}