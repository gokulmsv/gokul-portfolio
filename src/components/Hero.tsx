import { ArrowDown } from 'lucide-react';

function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 opacity-50"></div>

      <div className="container mx-auto px-6 relative z-10 text-center animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-slide-up">
          Hi, I'm <span className="text-cyan-400">Gokul</span>
        </h1>
        <p className="text-2xl md:text-3xl text-gray-300 mb-6 animate-slide-up-delay-1">
          Web Developer
        </p>
        <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto animate-slide-up-delay-2">
          Crafting elegant solutions with modern technologies.
          Turning complex problems into beautiful, intuitive applications.
        </p>
        <button
          onClick={scrollToProjects}
          className="bg-cyan-500 hover:bg-cyan-600 text-gray-900 font-semibold px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50 animate-slide-up-delay-3"
        >
          View My Work
        </button>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="text-cyan-400" size={32} />
      </div>
    </section>
  );
}

export default Hero;
