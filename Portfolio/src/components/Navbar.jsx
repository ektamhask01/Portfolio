import { useState, useEffect } from "react";
import { FiMenu, FiSun, FiMoon } from "react-icons/fi";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  const toggleDarkMode = () => {
    const html = document.documentElement;

    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDark(false);
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDark(true);
    }
  };

  return (
    <nav className="fixed w-full top-0 z-50 
    bg-white/30 dark:bg-gray-900/30 
    backdrop-blur-xl border-b border-white/20 
    px-6 py-4 flex justify-between items-center shadow-lg">

      {/* 🔥 LOGO WITH GRADIENT TEXT */}
      <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 via-indigo-500 to-purple-500 bg-clip-text text-transparent">
        Ekta
      </h1>

      {/* DESKTOP MENU */}
      <div className="hidden md:flex space-x-8 text-black dark:text-white font-medium">

        {["home", "about",  "skills" ,"projects", "contact"].map((item) => (
          <a
            key={item}
            href={`#${item}`}
            className="relative group capitalize"
          >
            {item}

            {/* 🔥 HOVER UNDERLINE EFFECT */}
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-pink-500 to-indigo-500 transition-all duration-300 group-hover:w-full"></span>
          </a>
        ))}

      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center space-x-4">

        {/* 🌙 DARK MODE BUTTON */}
        <button
          onClick={toggleDarkMode}
          className="text-xl p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        >
          {dark ? <FiSun /> : <FiMoon />}
        </button>

        {/* ☰ MENU */}
        <button
          className="md:hidden text-2xl p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          onClick={() => setOpen(!open)}
        >
          <FiMenu />
        </button>
      </div>

      {/* 📱 MOBILE MENU */}
      {open && (
        <div className="absolute top-16 left-0 w-full 
        bg-white/80 dark:bg-gray-900/80 
        backdrop-blur-lg flex flex-col items-center 
        space-y-4 py-6 shadow-md md:hidden 
        text-black dark:text-white">

          {["home", "projects", "contact", "about"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={() => setOpen(false)}
              className="text-lg capitalize hover:text-indigo-500 transition"
            >
              {item}
            </a>
          ))}

        </div>
      )}

    </nav>
  );
}

export default Navbar;