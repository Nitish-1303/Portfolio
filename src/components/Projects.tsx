import { ExternalLink, Github } from 'lucide-react';
import { useState } from 'react';

interface Project {
  title: string;
  description: string;
  detailedDescription: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  features: string[];
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      title: "CIMS Portal",
      description: "College Infrastructure Management System - A comprehensive portal for managing college infrastructure and resources efficiently.",
      detailedDescription: "The College Infrastructure Management System (CIMS) is a comprehensive web application designed to streamline the management of college infrastructure. This system provides a centralized platform for tracking, managing, and maintaining various college resources including classrooms, laboratories, equipment, and facilities. The portal features role-based access control, real-time reporting, and efficient resource allocation capabilities.",
      image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["React", "Node.js", "MongoDB", "Express.js", "Bootstrap"],
      githubUrl: "https://github.com/Nitish-1303/Batch-24-College-Infrastructure-Management-system-",
      features: [
        "Role-based access control for different user types",
        "Real-time infrastructure tracking and monitoring",
        "Resource allocation and scheduling system",
        "Comprehensive reporting and analytics",
        "Maintenance request management",
        "Dashboard with key performance indicators"
      ]
    },
    {
      title: "Source Code Analysis Tool",
      description: "An end-to-end source code analysis tool powered by Generative AI for comprehensive code review and quality assessment.",
      detailedDescription: "This innovative tool leverages the power of Generative AI to provide comprehensive source code analysis. It automatically reviews code quality, identifies potential bugs, suggests improvements, and provides detailed insights into code structure and performance. The tool supports multiple programming languages and integrates seamlessly into development workflows.",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Python", "Generative AI", "Machine Learning", "Flask", "React"],
      githubUrl: "https://github.com/Nitish-1303/End-to-end-Source-Code-Analysis-Generative-AI-Tool",
      features: [
        "AI-powered code quality analysis",
        "Multi-language support for code review",
        "Automated bug detection and suggestions",
        "Performance optimization recommendations",
        "Integration with popular IDEs and version control",
        "Detailed reporting and metrics dashboard"
      ]
    },
    {
      title: "Medical Chatbot",
      description: "An end-to-end medical chatbot project utilizing LLM, Pinecone, and LangChain for intelligent healthcare assistance.",
      detailedDescription: "This sophisticated medical chatbot combines the power of Large Language Models (LLM), vector databases (Pinecone), and LangChain to provide intelligent healthcare assistance. The chatbot can answer medical queries, provide health information, and assist users with preliminary medical guidance while maintaining accuracy and reliability through advanced AI technologies.",
      image: "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Python", "LangChain", "Pinecone", "LLM", "Streamlit", "OpenAI"],
      githubUrl: "https://github.com/Nitish-1303/End-to-End-Medical-Chatbot-Project-with-LLM-Pinecone-LangChain",
      features: [
        "Natural language processing for medical queries",
        "Vector database integration for accurate information retrieval",
        "LLM-powered intelligent responses",
        "Medical knowledge base integration",
        "User-friendly chat interface",
        "Reliable and accurate medical information delivery"
      ]
    }
  ];

  const openModal = (project: Project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <>
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A showcase of my recent work, demonstrating expertise in full-stack development, 
              AI/ML technologies, and innovative problem-solving approaches
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
                onClick={() => openModal(project)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-300"></div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors duration-200"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github size={16} />
                      View Code
                    </a>
                    <button
                      onClick={() => openModal(project)}
                      className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                    >
                      <ExternalLink size={16} />
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-64 object-cover rounded-t-2xl"
              />
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="p-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {selectedProject.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {selectedProject.detailedDescription}
              </p>
              
              <div className="mb-6">
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Key Features</h4>
                <ul className="space-y-2">
                  {selectedProject.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mb-6">
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex gap-4">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors duration-200"
                >
                  <Github size={18} />
                  View Source Code
                </a>
                <button
                  onClick={closeModal}
                  className="flex items-center gap-2 border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}