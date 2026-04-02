import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaJava,
} from "react-icons/fa";

import { SiTailwindcss, SiMongodb } from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 /> },
  { name: "CSS", icon: <FaCss3Alt /> },
  { name: "JavaScript", icon: <FaJs /> },
  { name: "React", icon: <FaReact /> },
  { name: "Tailwind", icon: <SiTailwindcss /> },
  { name: "Java", icon: <FaJava /> },
  { name: "MongoDB", icon: <SiMongodb /> },
];

function Skills() {
  return (
    <section
      id="skills"
      className="py-20 px-6 bg-gray-50 dark:bg-gradient-to-br dark:from-gray-900 dark:to-black"
    >
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="mb-10 text-3xl font-bold text-indigo-600">
          My Skills
        </h2>

        {/* ✅ HORIZONTAL SCROLL ROW */}
        <div  className="mt-1overflow-x-auto" >
          <div  className="flex gap-6 w-max animate-[scroll_20s_linear_infinite]">

            {skills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center gap-2 
                bg-white dark:bg-gray-800 
                px-5 py-3 rounded-full shadow-md 
                hover:scale-105 hover:shadow-xl transition whitespace-nowrap"
              >
                <span className="text-xl text-indigo-500">
                  {skill.icon}
                </span>

                <span className="text-gray-700 dark:text-white font-medium">
                  {skill.name}
                </span>
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;