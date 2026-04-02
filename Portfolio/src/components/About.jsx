import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="py-20 px-6 bg-white dark:bg-gray-900">
      <div className="max-w-5xl mx-auto text-center">

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-indigo-600"
        >
          About Me
        </motion.h2>

        {/* CONTENT */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-black-600 dark:text-gray-300 space-y-5 text-lg leading-relaxed"
        >

          <p>
            I am a <span className="font-semibold text-black dark:text-white">third-year Computer Engineering student </span> 
            at Dr. D. Y. Patil College of Engineering, Akurdi, passionate about building impactful digital solutions.
          </p>

          <p>
            I have a strong foundation in 
            <span className="font-semibold text-black dark:text-white"> Data Structures and Algorithms (DSA) using Java</span>, 
            which helps me solve problems efficiently and improve my logical thinking.
          </p>

          <p>
            As a <span className="font-semibold text-black dark:text-white">Frontend Developer</span>, 
            I create modern, responsive, and user-friendly interfaces using 
            <span className="font-semibold text-black dark:text-white"> HTML, CSS, JavaScript, React, and Tailwind CSS</span>.
          </p>

          <p>
            I enjoy turning ideas into real-world applications and have built projects like a 
            <span className="font-semibold text-black dark:text-white"> Disaster Management System</span> and a 
            <span className="font-semibold text-black dark:text-white"> Personal Portfolio Website</span>.
          </p>

          <p>
            My goal is to become a 
            <span className="font-semibold text-black dark:text-white"> skilled Software Developer </span> 
            and contribute to innovative and meaningful projects in the tech industry.
          </p>

        </motion.div>

      </div>
    </section>
  );
}

export default About;