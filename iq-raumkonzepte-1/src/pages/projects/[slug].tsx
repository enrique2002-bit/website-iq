import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import ProjectDetail from '../../components/ProjectDetail';
import { projects } from '../../data/fixtures/projects';

const ProjectPage = () => {
  const router = useRouter();
  const { slug } = router.query;
  const [project, setProject] = useState(null);

  useEffect(() => {
    if (slug) {
      const foundProject = projects.find((proj) => proj.slug === slug);
      setProject(foundProject);
    }
  }, [slug]);

  if (!project) {
    return <div>Loading...</div>;
  }

  return <ProjectDetail project={project} />;
};

export default ProjectPage;