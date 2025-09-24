import React, { useState, useEffect, useMemo } from 'react'; // Corrected import
import { allProjects, Project } from '../data/projects';
import { ArrowRight } from 'lucide-react';

const CATEGORIES = ['All', 'Commercial', 'Residential', 'Industrial', 'Public Safety'];

const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  
  // useMemo will re-calculate the filtered list only when the filter changes.
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return allProjects;
    return allProjects.filter(p => p.category === activeFilter);
  }, [activeFilter]);

  // Initialize activeProject based on the filtered list.
  const [activeProject, setActiveProject] = useState<Project | null>(
    filteredProjects.length > 0 ? filteredProjects[0] : null
  );

  // Effect to update the active project when the filter changes and the list is not empty.
  useEffect(() => {
    if (filteredProjects.length > 0) {
      setActiveProject(filteredProjects[0]);
    } else {
      setActiveProject(null);
    }
  }, [filteredProjects]);

  return (
    <section id="portfolio" className="py-20 bg-gray-100 dark:bg-gray-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Our Portfolio
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A showcase of our commitment to fire safety across various sectors. We have successfully completed over 100+ projects.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                activeFilter === category
                  ? 'bg-red-600 text-white shadow-lg'
                  : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-red-500 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Check if there are any projects to display */}
        {filteredProjects.length > 0 ? (
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column: Project List */}
            <div className="portfolio-list h-[600px] overflow-y-auto flex flex-col pr-4">
              {filteredProjects.map((project) => (
                // Using a button for better accessibility (keyboard navigation)
                <button
                  key={project.id}
                  onMouseEnter={() => setActiveProject(project)}
                  onFocus={() => setActiveProject(project)}
                  className={`group p-6 border-l-4 text-left transition-all duration-300 ${
                    activeProject?.id === project.id
                      ? 'border-red-500 bg-white dark:bg-gray-900'
                      : 'border-transparent hover:border-red-500/50 hover:bg-white/50 dark:hover:bg-gray-900/50'
                  }`}
                >
                  <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">{project.category}</span>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white mt-1 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-3">{project.description}</p>
                  <div className={`flex items-center gap-2 text-red-500 font-semibold transition-opacity duration-300 ${
                    activeProject?.id === project.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 focus:opacity-100'
                  }`}>
                    View Project <ArrowRight size={20} />
                  </div>
                </button>
              ))}
            </div>

            {/* Right Column: Image Preview */}
            <div className="sticky top-28 h-[600px] w-full rounded-lg overflow-hidden shadow-xl bg-gray-800 flex items-center justify-center">
              {activeProject && (
                <img
                  key={activeProject.id}
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover animate-fade-in-image"
                />
              )}
            </div>
          </div>
        ) : (
          // Elegant message for when no projects match the filter
          <div className="text-center py-24">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">No Projects Found</h3>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              There are no projects in the "{activeFilter}" category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;