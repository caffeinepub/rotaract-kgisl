import { createActor } from "@/backend";
import type { CreateProjectInput, Project, UpdateProjectInput } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

function useBackendActor() {
  return useActor(createActor);
}

export function useProjects() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Project[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await (
        actor as unknown as { listProjects: () => Promise<Project[]> }
      ).listProjects();
      return result;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddProject() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateProjectInput) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as {
          addProject: (input: CreateProjectInput) => Promise<Project>;
        }
      ).addProject(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
}

export function useUpdateProject() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: UpdateProjectInput) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as {
          updateProject: (input: UpdateProjectInput) => Promise<Project>;
        }
      ).updateProject(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
}

export function useDeleteProject() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as { deleteProject: (id: number) => Promise<void> }
      ).deleteProject(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
}
