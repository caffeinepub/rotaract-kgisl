import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Types "../types/content";

module {
  // ── Helpers ──────────────────────────────────────────────────────────────

  func nextIdThen(nextId : { var value : Nat }) : Nat {
    let id = nextId.value;
    nextId.value += 1;
    id;
  };

  // ── Project operations ───────────────────────────────────────────────────

  public func getProjects(
    projects : List.List<Types.Project>
  ) : [Types.Project] {
    projects.toArray();
  };

  public func addProject(
    projects : List.List<Types.Project>,
    nextId : { var value : Nat },
    input : Types.ProjectInput,
  ) : Types.Project {
    let project : Types.Project = {
      id = nextIdThen(nextId);
      title = input.title;
      description = input.description;
      category = input.category;
      year = input.year;
      posterImage = input.posterImage;
      createdAt = Time.now();
    };
    projects.add(project);
    project;
  };

  public func updateProject(
    projects : List.List<Types.Project>,
    id : Types.ContentId,
    input : Types.ProjectInput,
  ) : Bool {
    var found = false;
    projects.mapInPlace(func(p) {
      if (p.id == id) {
        found := true;
        { p with
          title = input.title;
          description = input.description;
          category = input.category;
          year = input.year;
          posterImage = input.posterImage;
        };
      } else { p };
    });
    found;
  };

  public func deleteProject(
    projects : List.List<Types.Project>,
    id : Types.ContentId,
  ) : Bool {
    let sizeBefore = projects.size();
    let filtered = projects.filter(func(p) { p.id != id });
    projects.clear();
    projects.append(filtered);
    projects.size() < sizeBefore;
  };

  // ── Event operations ─────────────────────────────────────────────────────

  public func getEvents(
    events : List.List<Types.Event>
  ) : [Types.Event] {
    events.toArray();
  };

  public func addEvent(
    events : List.List<Types.Event>,
    nextId : { var value : Nat },
    input : Types.EventInput,
  ) : Types.Event {
    let event : Types.Event = {
      id = nextIdThen(nextId);
      title = input.title;
      date = input.date;
      description = input.description;
      createdAt = Time.now();
    };
    events.add(event);
    event;
  };

  public func updateEvent(
    events : List.List<Types.Event>,
    id : Types.ContentId,
    input : Types.EventInput,
  ) : Bool {
    var found = false;
    events.mapInPlace(func(e) {
      if (e.id == id) {
        found := true;
        { e with
          title = input.title;
          date = input.date;
          description = input.description;
        };
      } else { e };
    });
    found;
  };

  public func deleteEvent(
    events : List.List<Types.Event>,
    id : Types.ContentId,
  ) : Bool {
    let sizeBefore = events.size();
    let filtered = events.filter(func(e) { e.id != id });
    events.clear();
    events.append(filtered);
    events.size() < sizeBefore;
  };

  // ── Gallery photo operations ─────────────────────────────────────────────

  public func getGalleryByEvent(
    photos : List.List<Types.GalleryPhoto>,
    eventId : Types.ContentId,
  ) : [Types.GalleryPhoto] {
    photos.filter(func(p) { p.eventId == eventId }).toArray();
  };

  public func getAllGalleryPhotos(
    photos : List.List<Types.GalleryPhoto>,
  ) : [Types.GalleryPhoto] {
    photos.toArray();
  };

  public func addGalleryPhoto(
    photos : List.List<Types.GalleryPhoto>,
    nextId : { var value : Nat },
    input : Types.GalleryPhotoInput,
  ) : Types.GalleryPhoto {
    // displayOrder = count of existing photos for this event + 1
    let eventCount = photos.filter(func(p) { p.eventId == input.eventId }).size();
    let photo : Types.GalleryPhoto = {
      id = nextIdThen(nextId);
      eventId = input.eventId;
      image = input.image;
      caption = input.caption;
      displayOrder = eventCount + 1;
      createdAt = Time.now();
    };
    photos.add(photo);
    photo;
  };

  public func deleteGalleryPhoto(
    photos : List.List<Types.GalleryPhoto>,
    id : Types.ContentId,
  ) : Bool {
    let sizeBefore = photos.size();
    let filtered = photos.filter(func(p) { p.id != id });
    photos.clear();
    photos.append(filtered);
    photos.size() < sizeBefore;
  };

  public func reorderGalleryPhotos(
    photos : List.List<Types.GalleryPhoto>,
    eventId : Types.ContentId,
    orderedIds : [Types.ContentId],
  ) : Bool {
    var changed = false;
    for ((idx, photoId) in orderedIds.enumerate()) {
      photos.mapInPlace(func(p) {
        if (p.id == photoId and p.eventId == eventId) {
          changed := true;
          { p with displayOrder = idx + 1 };
        } else { p };
      });
    };
    changed;
  };

  // ── Team member operations ───────────────────────────────────────────────

  public func getTeamMembers(
    members : List.List<Types.TeamMember>
  ) : [Types.TeamMember] {
    members.toArray();
  };

  public func addTeamMember(
    members : List.List<Types.TeamMember>,
    nextId : { var value : Nat },
    input : Types.TeamMemberInput,
  ) : Types.TeamMember {
    let displayOrder = members.size() + 1;
    let member : Types.TeamMember = {
      id = nextIdThen(nextId);
      name = input.name;
      position = input.position;
      bio = input.bio;
      photo = input.photo;
      displayOrder;
      isCharterMember = input.isCharterMember;
    };
    members.add(member);
    member;
  };

  public func addTeamMemberWithOrder(
    members : List.List<Types.TeamMember>,
    nextId : { var value : Nat },
    input : Types.TeamMemberInput,
    displayOrder : Nat,
  ) : Types.TeamMember {
    let member : Types.TeamMember = {
      id = nextIdThen(nextId);
      name = input.name;
      position = input.position;
      bio = input.bio;
      photo = input.photo;
      displayOrder;
      isCharterMember = input.isCharterMember;
    };
    members.add(member);
    member;
  };

  public func updateTeamMember(
    members : List.List<Types.TeamMember>,
    id : Types.ContentId,
    input : Types.TeamMemberInput,
  ) : Bool {
    var found = false;
    members.mapInPlace(func(m) {
      if (m.id == id) {
        found := true;
        { m with
          name = input.name;
          position = input.position;
          bio = input.bio;
          photo = input.photo;
          isCharterMember = input.isCharterMember;
        };
      } else { m };
    });
    found;
  };

  public func deleteTeamMember(
    members : List.List<Types.TeamMember>,
    id : Types.ContentId,
  ) : Bool {
    let sizeBefore = members.size();
    let filtered = members.filter(func(m) { m.id != id });
    members.clear();
    members.append(filtered);
    members.size() < sizeBefore;
  };

  public func reorderTeamMembers(
    members : List.List<Types.TeamMember>,
    orderedIds : [Types.ContentId],
  ) : Bool {
    var changed = false;
    for ((idx, memberId) in orderedIds.enumerate()) {
      members.mapInPlace(func(m) {
        if (m.id == memberId) {
          changed := true;
          { m with displayOrder = idx + 1 };
        } else { m };
      });
    };
    changed;
  };

  // ── Award operations ─────────────────────────────────────────────────────

  public func getAwards(
    awards : List.List<Types.Award>
  ) : [Types.Award] {
    awards.toArray();
  };

  public func addAward(
    awards : List.List<Types.Award>,
    nextId : { var value : Nat },
    input : Types.AwardInput,
  ) : Types.Award {
    let award : Types.Award = {
      id = nextIdThen(nextId);
      recipientName = input.recipientName;
      title = input.title;
      description = input.description;
      badgeImage = input.badgeImage;
      year = input.year;
      createdAt = Time.now();
    };
    awards.add(award);
    award;
  };

  public func updateAward(
    awards : List.List<Types.Award>,
    id : Types.ContentId,
    input : Types.AwardInput,
  ) : Bool {
    var found = false;
    awards.mapInPlace(func(a) {
      if (a.id == id) {
        found := true;
        { a with
          recipientName = input.recipientName;
          title = input.title;
          description = input.description;
          badgeImage = input.badgeImage;
          year = input.year;
        };
      } else { a };
    });
    found;
  };

  public func deleteAward(
    awards : List.List<Types.Award>,
    id : Types.ContentId,
  ) : Bool {
    let sizeBefore = awards.size();
    let filtered = awards.filter(func(a) { a.id != id });
    awards.clear();
    awards.append(filtered);
    awards.size() < sizeBefore;
  };
};
