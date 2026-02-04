// src/pages/Skills.jsx
function Skills() {
  const skills = [
    {
      name: "React",
      img: "https://raw.githubusercontent.com/github/explore/main/topics/react/react.png",
    },
    {
      name: "JavaScript",
      img: "https://raw.githubusercontent.com/github/explore/main/topics/javascript/javascript.png",
    },
    {
      name: "HTML / CSS",
      img: "https://raw.githubusercontent.com/github/explore/main/topics/html/html.png",
    },
    {
      name: "Git & GitHub",
      img: "https://raw.githubusercontent.com/github/explore/main/topics/github/github.png",
    },
  ];

  return (
    <section className="py-24 px-8 w-full">
      <h2 className="text-4xl font-bold mb-12 text-center text-white">
        Skills
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 w-full px-4">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="bg-gradient-to-r from-pink-200 via-purple-100 to-orange-100 shadow-lg p-6 rounded-xl flex flex-col items-center transform hover:scale-110 hover:shadow-2xl transition duration-500"
          >
            <img src={skill.img} alt={skill.name} className="w-16 h-16 mb-4" />
            <h3 className="font-semibold text-gray-800 text-lg">
              {skill.name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
