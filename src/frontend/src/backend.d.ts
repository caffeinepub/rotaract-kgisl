import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface GalleryPhoto {
    id: ContentId;
    eventId: ContentId;
    displayOrder: bigint;
    createdAt: Timestamp;
    caption: string;
    image: ExternalBlob;
}
export type Timestamp = bigint;
export type ContentId = bigint;
export interface AwardInput {
    title: string;
    badgeImage?: ExternalBlob;
    year: string;
    description: string;
    recipientName: string;
}
export interface Event {
    id: ContentId;
    title: string;
    date: string;
    createdAt: Timestamp;
    description: string;
}
export interface Award {
    id: ContentId;
    title: string;
    createdAt: Timestamp;
    badgeImage?: ExternalBlob;
    year: string;
    description: string;
    recipientName: string;
}
export interface GalleryPhotoInput {
    eventId: ContentId;
    caption: string;
    image: ExternalBlob;
}
export interface ProjectInput {
    title: string;
    year: string;
    description: string;
    category: ProjectCategory;
    posterImage?: ExternalBlob;
}
export interface EventInput {
    title: string;
    date: string;
    description: string;
}
export interface TeamMember {
    id: ContentId;
    bio: string;
    displayOrder: bigint;
    name: string;
    photo?: ExternalBlob;
    position: string;
    isCharterMember: boolean;
}
export interface TeamMemberInput {
    bio: string;
    name: string;
    photo?: ExternalBlob;
    position: string;
    isCharterMember: boolean;
}
export interface Project {
    id: ContentId;
    title: string;
    createdAt: Timestamp;
    year: string;
    description: string;
    category: ProjectCategory;
    posterImage?: ExternalBlob;
}
export enum ProjectCategory {
    education = "education",
    community = "community",
    professionalDevelopment = "professionalDevelopment",
    environment = "environment",
    health = "health"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addAward(input: AwardInput): Promise<Award>;
    addEvent(input: EventInput): Promise<Event>;
    addGalleryPhoto(input: GalleryPhotoInput): Promise<GalleryPhoto>;
    addProject(input: ProjectInput): Promise<Project>;
    addTeamMember(input: TeamMemberInput): Promise<TeamMember>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteAward(id: ContentId): Promise<boolean>;
    deleteEvent(id: ContentId): Promise<boolean>;
    deleteGalleryPhoto(id: ContentId): Promise<boolean>;
    deleteProject(id: ContentId): Promise<boolean>;
    deleteTeamMember(id: ContentId): Promise<boolean>;
    getCallerUserRole(): Promise<UserRole>;
    getGalleryByEvent(eventId: ContentId): Promise<Array<GalleryPhoto>>;
    isCallerAdmin(): Promise<boolean>;
    listAwards(): Promise<Array<Award>>;
    listEvents(): Promise<Array<Event>>;
    listGalleryPhotos(): Promise<Array<GalleryPhoto>>;
    listProjects(): Promise<Array<Project>>;
    listTeamMembers(): Promise<Array<TeamMember>>;
    reorderGalleryPhotos(eventId: ContentId, orderedIds: Array<ContentId>): Promise<boolean>;
    reorderTeamMembers(orderedIds: Array<ContentId>): Promise<boolean>;
    updateAward(id: ContentId, input: AwardInput): Promise<boolean>;
    updateEvent(id: ContentId, input: EventInput): Promise<boolean>;
    updateProject(id: ContentId, input: ProjectInput): Promise<boolean>;
    updateTeamMember(id: ContentId, input: TeamMemberInput): Promise<boolean>;
}
