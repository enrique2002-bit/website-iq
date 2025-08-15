import React from 'react';
import { useRouter } from 'next/router';
import { projects } from '../data/fixtures/projects';

const ProjectDetail = () => {
  const router = useRouter();
  const { slug } = router.query;

  const project = projects.find((proj) => proj.slug === slug);

  if (!project) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold">{project.title}</h1>
      <img src={project.image} alt={project.title} className="w-full h-auto" />
      <p className="mt-4">{project.description}</p>
      <h2 className="mt-6 text-2xl">Technologies Used</h2>
      <ul className="list-disc list-inside">
        {project.technologies.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
      <a href={project.pdf} className="mt-4 inline-block bg-accent text-white py-2 px-4 rounded">
        Download Project Details
      </a>
    </div>
  );
};

export default ProjectDetail;