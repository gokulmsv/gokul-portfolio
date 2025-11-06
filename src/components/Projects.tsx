import { ExternalLink, Github } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import gymImg from '../assets/gym.jpg';
import plant from '../assets/plants.jpg'

type Project = {
  title: string;
  description: string;
  tech: string[];
  image: string;
  github: string;
  demo: string;
};

function Projects() {
  const { ref, isVisible } = useScrollReveal();

  const projects: Project[] = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-featured online store with payment integration, inventory management, and analytics dashboard.',
      tech: ['React','Tailwind CSS','JavaScript'],
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: 'https://github.com/gokulmsv/Megamart',
      demo: 'https://mega-mart-smoky.vercel.app/',
    },
    {
      title: 'Task Management App',
      description: 'Collaborative project management tool with real-time updates, team chat, and progress tracking.',
      tech: ['React', 'Express', 'Node JS', 'MongoDB'],
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: 'https://github.com/gokulmsv/Actodo',
      demo: 'https://actodo-henna.vercel.app/',
    },
    {
      title: 'Gym Landing Page',
      description: 'Modern fitness landing page with smooth animations, pricing sections, and responsive UI built using SvelteKit.',
      tech: ['SvelteKit', 'Tailwind CSS', 'JavaScript', 'Netlify'],
      image: gymImg,
      github: 'https://github.com/gokulmsv/Gympage',
      demo: 'https://gym-sitepage.netlify.app/',
    },
    {
      title: 'Greenden',
      description: 'Online plant store landing page with product cards, responsive layout, and Tailwind-based modern UI.',
      tech: ['React','Tailwind CSS','JavaScript'],
      image: plant,
      github: 'https://github.com/gokulmsv/GreendenTailwind',
      demo: 'https://greenden-tailwind-dusky.vercel.app/',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-lg overflow-hidden shadow-xl transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20"
              >
                <div className="relative overflow-hidden group">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-400 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition-colors duration-300"
                    >
                      <Github size={20} />
                      <span>Code</span>
                    </a>
                    <a
                      href={project.demo}
                      className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                      <span>Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
