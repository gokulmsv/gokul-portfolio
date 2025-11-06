import { Code2, Lightbulb, Users, Zap } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

function About() {
  const { ref, isVisible } = useScrollReveal();

  const strengths = [
    { icon: Code2, title: 'Clean Code', description: 'Writing maintainable, scalable solutions' },
    { icon: Zap, title: 'Fast Learner', description: 'Quick to adapt to new technologies' },
    { icon: Users, title: 'Team Player', description: 'Collaborative and communicative' },
    { icon: Lightbulb, title: 'Problem Solver', description: 'Creative approach to challenges' },
  ];

  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-900 rounded-lg p-8 mb-12 shadow-xl">
              <p className="text-lg text-gray-300 mb-4 leading-relaxed">
               I'm a passionate Full Stack Web Developer Fresher with strong skills in building responsive and user-friendly web interfaces. I enjoy turning ideas into real websites using modern frontend technologies and clean UI designs.</p>
              <p className="text-lg text-gray-300 leading-relaxed">
                My journey in tech began with curiosity and self-learning, which inspired me to improve my skills through projects, online learning, and hands-on practice. I'm excited to work in collaborative environments where I can learn from experienced developers and contribute to impactful projects.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {strengths.map((strength, index) => {
                const Icon = strength.icon;
                return (
                  <div
                    key={index}
                    className="bg-gray-900 p-6 rounded-lg text-center transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20"
                  >
                    <div className="inline-block p-3 bg-cyan-500/10 rounded-full mb-4">
                      <Icon className="text-cyan-400" size={32} />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{strength.title}</h3>
                    <p className="text-gray-400 text-sm">{strength.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
