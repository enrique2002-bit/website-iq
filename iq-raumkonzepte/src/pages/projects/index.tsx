import React from 'react';
import ProjectsGrid from '../../components/ProjectsGrid';
import { projects } from '../../data/fixtures/projects';

const ProjectsPage = () => {
  return (
    <div className="container mx-auto px-4">
      <h1 className="text-3xl font-bold my-8">Unsere Projekte</h1>
      <ProjectsGrid projects={projects} />
    </div>
  );
};

export default ProjectsPage;