import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import ContentLib "lib/content";
import Types "types/content";
import ContentMixin "mixins/content-api";

actor {
  // ── Authorization state ──────────────────────────────────────────────────
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // ── Object storage ───────────────────────────────────────────────────────
  include MixinObjectStorage();

  // ── Content state ────────────────────────────────────────────────────────
  let projects = List.empty<Types.Project>();
  let events = List.empty<Types.Event>();
  let galleryPhotos = List.empty<Types.GalleryPhoto>();
  let teamMembers = List.empty<Types.TeamMember>();
  let awards = List.empty<Types.Award>();
  let nextId = { var value : Nat = 1 };

  // ── Seed data ─────────────────────────────────────────────────────────────
  // Projects
  ignore ContentLib.addProject(projects, nextId, {
    title = "Blood Donation Drive";
    description = "Organized a community blood donation camp in collaboration with local hospitals, collecting over 50 units of blood to support patients in need.";
    category = #health;
    year = "2025-2026";
    posterImage = null;
  });
  ignore ContentLib.addProject(projects, nextId, {
    title = "Tree Plantation Drive";
    description = "Planted 200 saplings across the college campus and surrounding areas to promote environmental sustainability and a greener future.";
    category = #environment;
    year = "2025-2026";
    posterImage = null;
  });
  ignore ContentLib.addProject(projects, nextId, {
    title = "Youth Leadership Workshop";
    description = "Conducted a two-day workshop empowering students with leadership skills, public speaking, and team management strategies for personal and professional growth.";
    category = #professionalDevelopment;
    year = "2025-2026";
    posterImage = null;
  });
  ignore ContentLib.addProject(projects, nextId, {
    title = "Health Awareness Camp";
    description = "Hosted a free health checkup and awareness camp covering nutrition, mental health, and preventive care for students and local community members.";
    category = #health;
    year = "2025-2026";
    posterImage = null;
  });
  ignore ContentLib.addProject(projects, nextId, {
    title = "Community Cleanup Initiative";
    description = "Mobilized 50+ volunteers to clean public spaces, parks, and streets in the local community, promoting civic responsibility and environmental care.";
    category = #community;
    year = "2025-2026";
    posterImage = null;
  });
  ignore ContentLib.addProject(projects, nextId, {
    title = "Academic Mentorship Program";
    description = "Paired senior students with juniors to provide academic guidance, career counseling, and study support throughout the academic year.";
    category = #education;
    year = "2025-2026";
    posterImage = null;
  });

  // Events
  ignore ContentLib.addEvent(events, nextId, {
    title = "Charter Installation Ceremony";
    date = "2025-04-15";
    description = "The historic charter installation ceremony that officially established the Rotaract Club of KGISL Institute of Technology under Rotaract District 3206, sponsored by Rotary Club of Coimbatore Elite.";
  });
  ignore ContentLib.addEvent(events, nextId, {
    title = "AURA Inauguration 2026-2027";
    date = "2026-07-01";
    description = "Grand inauguration of the Rotary Year 2026-2027 under the AURA theme — Awaken, Unite, Reignite, Achieve — led by President Rtr. Gugan Krithik R.";
  });

  // Team members (with specific displayOrder)
  ignore ContentLib.addTeamMemberWithOrder(teamMembers, nextId, {
    name = "Rtr. Gugan Krithik R";
    position = "President";
    bio = "Leading the Rotaract Club of KGISL Institute of Technology in the Rotary Year 2026-2027 under the AURA theme — Awaken, Unite, Reignite, Achieve.";
    photo = null;
    isCharterMember = false;
  }, 1);
  ignore ContentLib.addTeamMemberWithOrder(teamMembers, nextId, {
    name = "Rtr. Manikandan";
    position = "Secretary (Administration)";
    bio = "Handling the administrative affairs and ensuring smooth operations of the club for the Rotary Year 2026-2027.";
    photo = null;
    isCharterMember = false;
  }, 2);
  ignore ContentLib.addTeamMemberWithOrder(teamMembers, nextId, {
    name = "Rtr. Kabilesh";
    position = "Treasurer";
    bio = "Managing the financial records and funds of the club with transparency and accountability.";
    photo = null;
    isCharterMember = false;
  }, 3);
  ignore ContentLib.addTeamMemberWithOrder(teamMembers, nextId, {
    name = "Rtr. Priyanka";
    position = "Student Mentor";
    bio = "Guiding and mentoring club members in their personal and professional development journey.";
    photo = null;
    isCharterMember = false;
  }, 4);
  ignore ContentLib.addTeamMemberWithOrder(teamMembers, nextId, {
    name = "Dr. Chidhabaram";
    position = "Staff Coordinator";
    bio = "Providing faculty support and institutional coordination to ensure the club's activities align with college objectives.";
    photo = null;
    isCharterMember = false;
  }, 5);
  ignore ContentLib.addTeamMemberWithOrder(teamMembers, nextId, {
    name = "Rtr. PP Naren Krishanan";
    position = "Club Advisor";
    bio = "Offering experienced guidance and mentorship to the club board and members, drawing on years of Rotaract leadership.";
    photo = null;
    isCharterMember = false;
  }, 6);
  ignore ContentLib.addTeamMemberWithOrder(teamMembers, nextId, {
    name = "Rtr. Kishore";
    position = "Charter President";
    bio = "Founding President of the Rotaract Club of KGISL Institute of Technology (Rotary Year 2025-2026), who led the club from charter to its first year of service with 40+ members and 20+ projects.";
    photo = null;
    isCharterMember = true;
  }, 7);

  // Awards
  ignore ContentLib.addAward(awards, nextId, {
    recipientName = "Rtr. Abarnesh";
    title = "Editorial Board Recognition Badge";
    description = "Awarded the Editorial Board Recognition Badge by Charter DRR Rtr. MPHF GOGUL in recognition of outstanding contributions to editorial and communications work for Rotaract District 3206.";
    badgeImage = null;
    year = "2025-2026";
  });

  // ── Content API mixin ────────────────────────────────────────────────────
  include ContentMixin(accessControlState, projects, events, galleryPhotos, teamMembers, awards, nextId);
};
