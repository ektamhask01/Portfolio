import profile from "../assets/profile.jpeg";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa"; // ✅ NEW

function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center 
      bg-gradient-to-br from-indigo-200 via-pink-100 to-purple-100 
      dark:from-gray-950 dark:via-purple-950 dark:to-gray-900"
    >
      <div className="max-w-7xl mx-auto px-6 pt-24 w-full grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT */}
        <motion.div className="max-w-xl"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 dark:text-white leading-tight">
            Hi, I'm <span className="text-indigo-600">Ekta</span> 👋
          </h1>

          <TypeAnimation
            sequence={[
              "Frontend Developer 💻",
              2000,
              "React Developer ⚛️",
              2000,
              "Software Engineer 💻",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
            className="block mt-4 text-xl text-indigo-600 font-semibold"
          />

          <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-md">
            Passionate Computer Engineering student building modern, user-friendly web applications and Softwares.
          </p>

          {/* BUTTONS */}
          <div className="mt-6 flex gap-4 flex-wrap">
            <a href="#projects">
              <button className="px-6 py-3 bg-indigo-500 text-white rounded-xl shadow-lg hover:scale-105 hover:bg-indigo-600 transition">
                View Projects
              </button>
            </a>

            <a href="#contact">
              <button className="px-6 py-3 border border-indigo-500 text-indigo-500 rounded-xl hover:bg-indigo-500 hover:text-white transition">
                Contact Me
              </button>
            </a>

            <a href="/resume.pdf" download>
              <button className="px-6 py-3 bg-green-500 text-white rounded-xl hover:scale-105 transition">
                Resume
              </button>
            </a>
          </div>

          {/* ✅ SOCIAL ICONS (UPDATED) */}
          <div className="mt-6 flex items-center gap-6 text-2xl">

            <a
              href="https://github.com/ektamhask01"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 dark:text-white hover:text-indigo-500 transition transform hover:scale-125"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/ekta-mhaske-529350284"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-indigo-500 transition transform hover:scale-125"
            >
              <FaLinkedin /> 
            </a>
          

          </div>

        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center relative"
        >
          <div className="absolute w-80 h-80 bg-indigo-400 rounded-full blur-3xl opacity-30"></div>

          <img
            src={profile}
            alt="Ekta"
            className="relative w-80 h-80 md:w-96 md:h-96 object-cover rounded-full shadow-2xl border-4 border-white dark:border-gray-800"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Home; 