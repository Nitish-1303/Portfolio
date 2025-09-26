import { Code, Palette, Zap, Users } from 'lucide-react';

export default function About() {
  const skills = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Full-Stack Development",
      description: "Proficient in React, Node.js, Python, and modern web technologies"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "DevOps Engineering",
      description: "Experience with CI/CD, containerization, and cloud deployment strategies"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Machine Learning",
      description: "Building intelligent systems with ML algorithms and AI technologies"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Cybersecurity",
      description: "Understanding security principles and implementing secure solutions"
    }
  ];

  const technologies = [
    "JavaScript", "TypeScript", "React", "Node.js", "Python", "PostgreSQL",
    "MongoDB", "Docker", "Git", "Machine Learning", "LangChain", "Pinecone", "AWS"
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            My name is Yeluru Nitish and I am a Full Stack Developer, DevOps and Machine Learning Engineer.
            I completed my B.Tech in Computer Science Engineering from Baba institute of Technology and Sciences. 
            I'm passionate about creating innovative solutions that combine cutting-edge technology with 
            practical applications. I love turning complex problems into simple, elegant solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="text-blue-600 mb-4 flex justify-center">
                {skill.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {skill.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {skill.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Technologies I Work With
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((tech, index) => (
              <span
                key={index}
                className="bg-white px-4 py-2 rounded-full text-sm font-medium text-gray-700 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}