import { createActor } from "@/backend";
import type { Award, CreateAwardInput, UpdateAwardInput } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

function useBackendActor() {
  return useActor(createActor);
}

export function useAwards() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Award[]>({
    queryKey: ["awards"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await (
        actor as unknown as { listAwards: () => Promise<Award[]> }
      ).listAwards();
      return result;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddAward() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateAwardInput) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as {
          addAward: (input: CreateAwardInput) => Promise<Award>;
        }
      ).addAward(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["awards"] });
    },
  });
}

export function useUpdateAward() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: UpdateAwardInput) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as {
          updateAward: (input: UpdateAwardInput) => Promise<Award>;
        }
      ).updateAward(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["awards"] });
    },
  });
}

export function useDeleteAward() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as { deleteAward: (id: number) => Promise<void> }
      ).deleteAward(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["awards"] });
    },
  });
}
