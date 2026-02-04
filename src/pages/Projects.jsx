// src/pages/Projects.jsx
const projects = [
  {
    title: "Portfolio Website",
    desc: "My personal portfolio built with React and Tailwind.",
  },
  {
    title: "Todo App",
    desc: "A simple Todo application using React Hooks.",
  },
  {
    title: "Weather App",
    desc: "A weather forecast app using OpenWeather API.",
  },
];

function Projects() {
  return (
    <section className="py-24 px-8 w-full">
      <h2 className="text-4xl font-bold mb-12 text-center text-white">
        Projects
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((p, index) => (
          <div
            key={index}
            className="bg-black/50 rounded-xl shadow-md p-6 transition transform hover:scale-105 hover:shadow-xl"
          >
            <h3 className="text-2xl font-bold mb-2 text-white">{p.title}</h3>
            <p className="text-gray-200">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
