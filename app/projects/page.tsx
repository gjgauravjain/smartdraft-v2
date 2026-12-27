import { PrivateRoute } from "@/components/routes";
import ProjectsList from "@/components/projects/list/ProjectsList";

const ProjectsPage = () => {
  return (
    <PrivateRoute area="draft">
      <ProjectsList />
    </PrivateRoute>
  );
};

export default ProjectsPage;
