import type { ExternalBlob } from "@/backend";

export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  year: string;
  posterImage?: ExternalBlob;
  createdAt: bigint;
}

export interface Event {
  id: number;
  title: string;
  date: string;
  description: string;
  createdAt: bigint;
}

export interface GalleryPhoto {
  id: number;
  eventId: number;
  image: ExternalBlob;
  caption: string;
  displayOrder: number;
  createdAt: bigint;
}

export interface TeamMember {
  id: number;
  name: string;
  position: string;
  bio: string;
  photo?: ExternalBlob;
  displayOrder: number;
  isCharterMember: boolean;
}

export interface Award {
  id: number;
  recipientName: string;
  title: string;
  description: string;
  badgeImage?: ExternalBlob;
  year: string;
  createdAt: bigint;
}

export interface CreateProjectInput {
  title: string;
  description: string;
  category: string;
  year: string;
  posterImage?: ExternalBlob;
}

export interface UpdateProjectInput extends CreateProjectInput {
  id: number;
}

export interface CreateEventInput {
  title: string;
  date: string;
  description: string;
}

export interface UpdateEventInput extends CreateEventInput {
  id: number;
}

export interface CreateGalleryPhotoInput {
  eventId: number;
  image: ExternalBlob;
  caption: string;
  displayOrder: number;
}

export interface CreateTeamMemberInput {
  name: string;
  position: string;
  bio: string;
  photo?: ExternalBlob;
  displayOrder: number;
  isCharterMember: boolean;
}

export interface UpdateTeamMemberInput extends CreateTeamMemberInput {
  id: number;
}

export interface CreateAwardInput {
  recipientName: string;
  title: string;
  description: string;
  badgeImage?: ExternalBlob;
  year: string;
}

export interface UpdateAwardInput extends CreateAwardInput {
  id: number;
}
