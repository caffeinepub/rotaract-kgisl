import { createActor } from "@/backend";
import type { CreateGalleryPhotoInput, GalleryPhoto } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

function useBackendActor() {
  return useActor(createActor);
}

export function useGallery() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<GalleryPhoto[]>({
    queryKey: ["gallery"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await (
        actor as unknown as { listGalleryPhotos: () => Promise<GalleryPhoto[]> }
      ).listGalleryPhotos();
      return result;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGalleryByEvent(eventId: number) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<GalleryPhoto[]>({
    queryKey: ["gallery", eventId],
    queryFn: async () => {
      if (!actor) return [];
      const all = await (
        actor as unknown as { listGalleryPhotos: () => Promise<GalleryPhoto[]> }
      ).listGalleryPhotos();
      return all.filter((p) => p.eventId === eventId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddGalleryPhoto() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateGalleryPhotoInput) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as {
          addGalleryPhoto: (
            input: CreateGalleryPhotoInput,
          ) => Promise<GalleryPhoto>;
        }
      ).addGalleryPhoto(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["gallery"] });
    },
  });
}

export function useDeleteGalleryPhoto() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as {
          deleteGalleryPhoto: (id: number) => Promise<void>;
        }
      ).deleteGalleryPhoto(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["gallery"] });
    },
  });
}
