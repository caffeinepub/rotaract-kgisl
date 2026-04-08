import type { backendInterface } from "../backend";
import { ProjectCategory, UserRole } from "../backend";
import type { Project, Event, GalleryPhoto, TeamMember, Award } from "../backend";

const now = BigInt(Date.now()) * BigInt(1_000_000);

const mockProjects: Project[] = [
  {
    id: BigInt(1),
    title: "Blood Donation Drive",
    description: "Organized a community blood donation camp in collaboration with local hospitals, collecting over 50 units of blood to support patients in need.",
    category: ProjectCategory.health,
    year: "2025-2026",
    createdAt: now,
    posterImage: undefined,
  },
  {
    id: BigInt(2),
    title: "Tree Plantation Drive",
    description: "Planted 200 saplings across the college campus and surrounding areas to promote environmental sustainability and a greener future.",
    category: ProjectCategory.environment,
    year: "2025-2026",
    createdAt: now,
    posterImage: undefined,
  },
  {
    id: BigInt(3),
    title: "Youth Leadership Workshop",
    description: "Conducted a two-day workshop empowering students with leadership skills, public speaking, and team management strategies.",
    category: ProjectCategory.professionalDevelopment,
    year: "2025-2026",
    createdAt: now,
    posterImage: undefined,
  },
  {
    id: BigInt(4),
    title: "Health Awareness Camp",
    description: "Hosted a free health checkup and awareness camp covering nutrition, mental health, and preventive care.",
    category: ProjectCategory.health,
    year: "2025-2026",
    createdAt: now,
    posterImage: undefined,
  },
  {
    id: BigInt(5),
    title: "Community Cleanup Initiative",
    description: "Mobilized 50+ volunteers to clean public spaces, parks, and streets in the local community.",
    category: ProjectCategory.community,
    year: "2025-2026",
    createdAt: now,
    posterImage: undefined,
  },
  {
    id: BigInt(6),
    title: "Academic Mentorship Program",
    description: "Paired senior students with juniors to provide academic guidance, career counseling, and study support.",
    category: ProjectCategory.education,
    year: "2025-2026",
    createdAt: now,
    posterImage: undefined,
  },
];

const mockEvents: Event[] = [
  {
    id: BigInt(7),
    title: "Charter Installation Ceremony",
    date: "2025-04-15",
    description: "The historic charter installation ceremony that officially established the Rotaract Club of KGISL Institute of Technology under Rotaract District 3206.",
    createdAt: now,
  },
  {
    id: BigInt(8),
    title: "AURA Inauguration 2026-2027",
    date: "2026-07-01",
    description: "Grand inauguration of the Rotary Year 2026-2027 under the AURA theme — Awaken, Unite, Reignite, Achieve — led by President Rtr. Gugan Krithik R.",
    createdAt: now,
  },
];

const mockTeamMembers: TeamMember[] = [
  {
    id: BigInt(9),
    name: "Rtr. Gugan Krithik R",
    position: "President",
    bio: "Leading the Rotaract Club of KGISL Institute of Technology in the Rotary Year 2026-2027 under the AURA theme — Awaken, Unite, Reignite, Achieve.",
    photo: undefined,
    isCharterMember: false,
    displayOrder: BigInt(1),
  },
  {
    id: BigInt(10),
    name: "Rtr. Manikandan",
    position: "Secretary (Administration)",
    bio: "Handling the administrative affairs and ensuring smooth operations of the club for the Rotary Year 2026-2027.",
    photo: undefined,
    isCharterMember: false,
    displayOrder: BigInt(2),
  },
  {
    id: BigInt(11),
    name: "Rtr. Kabilesh",
    position: "Treasurer",
    bio: "Managing the financial records and funds of the club with transparency and accountability.",
    photo: undefined,
    isCharterMember: false,
    displayOrder: BigInt(3),
  },
  {
    id: BigInt(12),
    name: "Rtr. Priyanka",
    position: "Student Mentor",
    bio: "Guiding and mentoring club members in their personal and professional development journey.",
    photo: undefined,
    isCharterMember: false,
    displayOrder: BigInt(4),
  },
  {
    id: BigInt(13),
    name: "Dr. Chidhabaram",
    position: "Staff Coordinator",
    bio: "Providing faculty support and institutional coordination to ensure the club's activities align with college objectives.",
    photo: undefined,
    isCharterMember: false,
    displayOrder: BigInt(5),
  },
  {
    id: BigInt(14),
    name: "Rtr. PP Naren Krishanan",
    position: "Club Advisor",
    bio: "Offering experienced guidance and mentorship to the club board and members.",
    photo: undefined,
    isCharterMember: false,
    displayOrder: BigInt(6),
  },
  {
    id: BigInt(15),
    name: "Rtr. Kishore",
    position: "Charter President",
    bio: "Founding President of the Rotaract Club of KGISL Institute of Technology (Rotary Year 2025-2026), who led the club from charter to its first year of service with 40+ members and 20+ projects.",
    photo: undefined,
    isCharterMember: true,
    displayOrder: BigInt(7),
  },
];

const mockAwards: Award[] = [
  {
    id: BigInt(16),
    recipientName: "Rtr. Abarnesh",
    title: "Editorial Board Recognition Badge",
    description: "Awarded the Editorial Board Recognition Badge by Charter DRR Rtr. MPHF GOGUL in recognition of outstanding contributions to editorial and communications work.",
    badgeImage: undefined,
    year: "2025-2026",
    createdAt: now,
  },
];

const mockGalleryPhotos: GalleryPhoto[] = [];

export const mockBackend: backendInterface = {
  addAward: async (input) => ({ id: BigInt(99), ...input, createdAt: now }),
  addEvent: async (input) => ({ id: BigInt(99), ...input, createdAt: now }),
  addGalleryPhoto: async (input) => ({ id: BigInt(99), ...input, displayOrder: BigInt(0), createdAt: now }),
  addProject: async (input) => ({ id: BigInt(99), ...input, createdAt: now }),
  addTeamMember: async (input) => ({ id: BigInt(99), ...input, displayOrder: BigInt(0) }),
  assignCallerUserRole: async () => undefined,
  deleteAward: async () => true,
  deleteEvent: async () => true,
  deleteGalleryPhoto: async () => true,
  deleteProject: async () => true,
  deleteTeamMember: async () => true,
  getCallerUserRole: async () => UserRole.guest,
  getGalleryByEvent: async () => mockGalleryPhotos,
  isCallerAdmin: async () => false,
  listAwards: async () => mockAwards,
  listEvents: async () => mockEvents,
  listGalleryPhotos: async () => mockGalleryPhotos,
  listProjects: async () => mockProjects,
  listTeamMembers: async () => mockTeamMembers,
  reorderGalleryPhotos: async () => true,
  reorderTeamMembers: async () => true,
  updateAward: async () => true,
  updateEvent: async () => true,
  updateProject: async () => true,
  updateTeamMember: async () => true,
  _immutableObjectStorageBlobsAreLive: async () => [],
  _immutableObjectStorageBlobsToDelete: async () => [],
  _immutableObjectStorageConfirmBlobDeletion: async () => undefined,
  _immutableObjectStorageCreateCertificate: async () => ({ method: "", blob_hash: "" }),
  _immutableObjectStorageRefillCashier: async () => ({ success: true }),
  _immutableObjectStorageUpdateGatewayPrincipals: async () => undefined,
  _initializeAccessControl: async () => undefined,
};
