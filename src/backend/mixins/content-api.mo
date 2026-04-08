import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ContentLib "../lib/content";
import Types "../types/content";

mixin (
  accessControlState : AccessControl.AccessControlState,
  projects : List.List<Types.Project>,
  events : List.List<Types.Event>,
  galleryPhotos : List.List<Types.GalleryPhoto>,
  teamMembers : List.List<Types.TeamMember>,
  awards : List.List<Types.Award>,
  nextId : { var value : Nat },
) {
  // ── Public read methods ──────────────────────────────────────────────────

  public query func listProjects() : async [Types.Project] {
    ContentLib.getProjects(projects);
  };

  public query func listEvents() : async [Types.Event] {
    ContentLib.getEvents(events);
  };

  public query func listGalleryPhotos() : async [Types.GalleryPhoto] {
    ContentLib.getAllGalleryPhotos(galleryPhotos);
  };

  public query func getGalleryByEvent(eventId : Types.ContentId) : async [Types.GalleryPhoto] {
    ContentLib.getGalleryByEvent(galleryPhotos, eventId);
  };

  public query func listTeamMembers() : async [Types.TeamMember] {
    ContentLib.getTeamMembers(teamMembers);
  };

  public query func listAwards() : async [Types.Award] {
    ContentLib.getAwards(awards);
  };

  // ── Admin write methods — projects ───────────────────────────────────────

  public shared ({ caller }) func addProject(input : Types.ProjectInput) : async Types.Project {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add projects");
    };
    ContentLib.addProject(projects, nextId, input);
  };

  public shared ({ caller }) func updateProject(id : Types.ContentId, input : Types.ProjectInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update projects");
    };
    ContentLib.updateProject(projects, id, input);
  };

  public shared ({ caller }) func deleteProject(id : Types.ContentId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete projects");
    };
    ContentLib.deleteProject(projects, id);
  };

  // ── Admin write methods — events ─────────────────────────────────────────

  public shared ({ caller }) func addEvent(input : Types.EventInput) : async Types.Event {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add events");
    };
    ContentLib.addEvent(events, nextId, input);
  };

  public shared ({ caller }) func updateEvent(id : Types.ContentId, input : Types.EventInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update events");
    };
    ContentLib.updateEvent(events, id, input);
  };

  public shared ({ caller }) func deleteEvent(id : Types.ContentId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete events");
    };
    ContentLib.deleteEvent(events, id);
  };

  // ── Admin write methods — gallery ────────────────────────────────────────

  public shared ({ caller }) func addGalleryPhoto(input : Types.GalleryPhotoInput) : async Types.GalleryPhoto {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add gallery photos");
    };
    ContentLib.addGalleryPhoto(galleryPhotos, nextId, input);
  };

  public shared ({ caller }) func deleteGalleryPhoto(id : Types.ContentId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete gallery photos");
    };
    ContentLib.deleteGalleryPhoto(galleryPhotos, id);
  };

  public shared ({ caller }) func reorderGalleryPhotos(eventId : Types.ContentId, orderedIds : [Types.ContentId]) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can reorder gallery photos");
    };
    ContentLib.reorderGalleryPhotos(galleryPhotos, eventId, orderedIds);
  };

  // ── Admin write methods — team members ───────────────────────────────────

  public shared ({ caller }) func addTeamMember(input : Types.TeamMemberInput) : async Types.TeamMember {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add team members");
    };
    ContentLib.addTeamMember(teamMembers, nextId, input);
  };

  public shared ({ caller }) func updateTeamMember(id : Types.ContentId, input : Types.TeamMemberInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update team members");
    };
    ContentLib.updateTeamMember(teamMembers, id, input);
  };

  public shared ({ caller }) func deleteTeamMember(id : Types.ContentId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete team members");
    };
    ContentLib.deleteTeamMember(teamMembers, id);
  };

  public shared ({ caller }) func reorderTeamMembers(orderedIds : [Types.ContentId]) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can reorder team members");
    };
    ContentLib.reorderTeamMembers(teamMembers, orderedIds);
  };

  // ── Admin write methods — awards ─────────────────────────────────────────

  public shared ({ caller }) func addAward(input : Types.AwardInput) : async Types.Award {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add awards");
    };
    ContentLib.addAward(awards, nextId, input);
  };

  public shared ({ caller }) func updateAward(id : Types.ContentId, input : Types.AwardInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update awards");
    };
    ContentLib.updateAward(awards, id, input);
  };

  public shared ({ caller }) func deleteAward(id : Types.ContentId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete awards");
    };
    ContentLib.deleteAward(awards, id);
  };
};
