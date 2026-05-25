import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getProjects, saveProject, deleteProject } from '../services/projectService';
import { Project } from '../types';

export function useProjectsQuery(userId: string | undefined) {
  return useQuery<Project[]>({
    queryKey: ['projects', userId],
    queryFn: () => getProjects(userId || 'guest'),
    enabled: !!userId,
    staleTime: 60000,
  });
}

export function useSaveProjectMutation() {
  const queryClient = useQueryClient();

  return useMutation<Project, Error, Project>({
    mutationFn: (project: Project) => saveProject(project),
    onSuccess: (saved, variables) => {
      queryClient.invalidateQueries({ queryKey: ['projects', variables.userId] });
    },
  });
}

export function useDeleteProjectMutation() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, { id: string; userId: string }>({
    mutationFn: ({ id, userId }) => deleteProject(id, userId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['projects', variables.userId] });
    },
  });
}
