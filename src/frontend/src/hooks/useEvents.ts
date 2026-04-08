import { createActor } from "@/backend";
import type { CreateEventInput, Event, UpdateEventInput } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

function useBackendActor() {
  return useActor(createActor);
}

export function useEvents() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Event[]>({
    queryKey: ["events"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await (
        actor as unknown as { listEvents: () => Promise<Event[]> }
      ).listEvents();
      return result;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddEvent() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateEventInput) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as {
          addEvent: (input: CreateEventInput) => Promise<Event>;
        }
      ).addEvent(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
}

export function useUpdateEvent() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: UpdateEventInput) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as {
          updateEvent: (input: UpdateEventInput) => Promise<Event>;
        }
      ).updateEvent(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
}

export function useDeleteEvent() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as { deleteEvent: (id: number) => Promise<void> }
      ).deleteEvent(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
}
