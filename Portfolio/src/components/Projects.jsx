import project1 from "../assets/project1.png"; // ✅ IMPORTANT

const projects = [
  {
    title: "Portfolio Website",
    description: "Built using React & Tailwind with dark mode",
    image: project1, // ✅ FIXED
    github: "https://github.com/YOUR_USERNAME/portfolio",
    live: "https://your-portfolio.vercel.app",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="py-20 px-6 bg-white dark:bg-gradient-to-br dark:from-gray-900 dark:to-black"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold text-center text-indigo-600">
          My Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:scale-105 transition"
            >
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-48 object-cover" // ✅ better UI
              />

              <div className="p-4">
                <h3 className="text-xl font-semibold dark:text-white">
                  {project.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  {project.description}
                </p>

                <div className="flex gap-4 mt-3">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    className="text-indigo-500 hover:underline"
                  >
                    Code
                  </a>

                  <a 
                    href={project.live} 
                    target="_blank" 
                    className="text-green-500 hover:underline"
                  >
                    Live
                  </a>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;