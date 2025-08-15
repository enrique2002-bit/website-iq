import React from 'react';
import { motion } from 'framer-motion';

interface ProjectCardProps {
  title: string;
  description: string;
  imageUrl: string;
  slug: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, imageUrl, slug }) => {
  return (
    <motion.div
      className="relative overflow-hidden rounded-lg shadow-lg transition-transform duration-300 hover:scale-105"
      whileHover={{ scale: 1.05 }}
    >
      <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4 bg-white">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="mt-2 text-gray-600">{description}</p>
        <a href={`/projects/${slug}`} className="mt-4 inline-block text-accent hover:underline">
          Mehr erfahren
        </a>
      </div>
    </motion.div>
  );
};

export default ProjectCard;