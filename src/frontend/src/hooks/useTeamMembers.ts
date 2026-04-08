import { createActor } from "@/backend";
import type {
  CreateTeamMemberInput,
  TeamMember,
  UpdateTeamMemberInput,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

function useBackendActor() {
  return useActor(createActor);
}

export function useTeamMembers() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<TeamMember[]>({
    queryKey: ["team"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await (
        actor as unknown as { listTeamMembers: () => Promise<TeamMember[]> }
      ).listTeamMembers();
      return result.sort((a, b) => a.displayOrder - b.displayOrder);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddTeamMember() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateTeamMemberInput) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as {
          addTeamMember: (input: CreateTeamMemberInput) => Promise<TeamMember>;
        }
      ).addTeamMember(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["team"] });
    },
  });
}

export function useUpdateTeamMember() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: UpdateTeamMemberInput) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as {
          updateTeamMember: (
            input: UpdateTeamMemberInput,
          ) => Promise<TeamMember>;
        }
      ).updateTeamMember(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["team"] });
    },
  });
}

export function useDeleteTeamMember() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as { deleteTeamMember: (id: number) => Promise<void> }
      ).deleteTeamMember(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["team"] });
    },
  });
}
