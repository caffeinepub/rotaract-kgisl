import Storage "mo:caffeineai-object-storage/Storage";
import Common "common";

module {
  public type Timestamp = Common.Timestamp;
  public type ContentId = Common.ContentId;

  // Project entity
  public type ProjectCategory = {
    #community;
    #health;
    #education;
    #environment;
    #professionalDevelopment;
  };

  public type Project = {
    id : ContentId;
    title : Text;
    description : Text;
    category : ProjectCategory;
    year : Text;
    posterImage : ?Storage.ExternalBlob;
    createdAt : Timestamp;
  };

  public type ProjectInput = {
    title : Text;
    description : Text;
    category : ProjectCategory;
    year : Text;
    posterImage : ?Storage.ExternalBlob;
  };

  // Event entity
  public type Event = {
    id : ContentId;
    title : Text;
    date : Text;
    description : Text;
    createdAt : Timestamp;
  };

  public type EventInput = {
    title : Text;
    date : Text;
    description : Text;
  };

  // Gallery photo entity
  public type GalleryPhoto = {
    id : ContentId;
    eventId : ContentId;
    image : Storage.ExternalBlob;
    caption : Text;
    displayOrder : Nat;
    createdAt : Timestamp;
  };

  public type GalleryPhotoInput = {
    eventId : ContentId;
    image : Storage.ExternalBlob;
    caption : Text;
  };

  // Team member entity
  public type TeamMember = {
    id : ContentId;
    name : Text;
    position : Text;
    bio : Text;
    photo : ?Storage.ExternalBlob;
    displayOrder : Nat;
    isCharterMember : Bool;
  };

  public type TeamMemberInput = {
    name : Text;
    position : Text;
    bio : Text;
    photo : ?Storage.ExternalBlob;
    isCharterMember : Bool;
  };

  // Award entity
  public type Award = {
    id : ContentId;
    recipientName : Text;
    title : Text;
    description : Text;
    badgeImage : ?Storage.ExternalBlob;
    year : Text;
    createdAt : Timestamp;
  };

  public type AwardInput = {
    recipientName : Text;
    title : Text;
    description : Text;
    badgeImage : ?Storage.ExternalBlob;
    year : Text;
  };
};
