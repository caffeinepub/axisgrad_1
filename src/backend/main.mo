import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Time "mo:core/Time";
import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Int "mo:core/Int";

actor {
  type MessageRole = { #user; #assistant };

  type Message = {
    content : Text;
    role : MessageRole;
    timestamp : Time.Time;
  };

  module Message {
    public func compare(message1 : Message, message2 : Message) : { #less; #equal; #greater } {
      compareByTimestamp(message1, message2);
    };
    public func compareByTimestamp(message1 : Message, message2 : Message) : { #less; #equal; #greater } {
      Int.compare(message2.timestamp, message1.timestamp); // Most recent first
    };
  };

  type AcademicBackground = {
    specialization : Text;
    university : Text;
    cgpa : Float;
    greScore : Float;
    ieltsScore : Float;
    toeflScore : Float;
    certifications : [Text];
  };

  type Budget = {
    currency : Text;
    range : Text;
  };

  type UserProfile = {
    academicBackground : AcademicBackground;
    budget : Budget;
    preferredCountries : [Text];
    countryStateOptions : [(Text, [Text])];
    suburbanPreference : Text;
    intake : Text;
    experience : Bool;
    offerLetterStatus : Text;
    workExperienceYears : Text;
    workExperienceFuture : Text;
    workExperienceWithStudying : Text;
    scholarships : Text;
    additionalDocuments : Text;
    loans : Text;
    spouse : ?Text;
    coapplicant : ?Text;
  };

  type DocumentType = { #sop; #lor };

  type Document = {
    title : Text;
    docType : DocumentType;
    content : Text;
    timestamp : Time.Time;
  };

  module Document {
    public func compareByTimestamp(doc1 : Document, doc2 : Document) : { #less; #equal; #greater } {
      Int.compare(doc2.timestamp, doc1.timestamp); // Most recent first
    };
  };

  type UserData = {
    messages : List.List<Message>;
    documents : List.List<Document>;
    profile : ?UserProfile;
  };

  let users = Map.empty<Principal, UserData>();

  public shared ({ caller }) func upsertProfile(profile : UserProfile) : async () {
    if (caller.isAnonymous()) { Runtime.trap("Anonymous user cannot create profile") };
    let userData : UserData = switch (users.get(caller)) {
      case (null) {
        {
          messages = List.empty<Message>();
          documents = List.empty<Document>();
          profile = ?profile;
        };
      };
      case (?data) {
        { data with profile = ?profile };
      };
    };
    users.add(caller, userData);
  };

  public shared ({ caller }) func addMessage(content : Text, role : MessageRole) : async () {
    if (caller.isAnonymous()) { Runtime.trap("Anonymous user cannot send message") };
    let message : Message = {
      content;
      role;
      timestamp = Time.now();
    };

    let userData : UserData = switch (users.get(caller)) {
      case (null) {
        {
          messages = List.fromArray([message]);
          documents = List.empty<Document>();
          profile = null;
        };
      };
      case (?data) {
        let updatedMessages = data.messages.clone();
        updatedMessages.add(message);
        { data with messages = updatedMessages };
      };
    };

    users.add(caller, userData);
  };

  public shared ({ caller }) func addDocument(title : Text, docType : DocumentType, content : Text) : async () {
    if (caller.isAnonymous()) { Runtime.trap("Anonymous user cannot add document") };
    let document : Document = {
      title;
      docType;
      content;
      timestamp = Time.now();
    };

    let userData : UserData = switch (users.get(caller)) {
      case (null) {
        {
          messages = List.empty<Message>();
          documents = List.fromArray([document]);
          profile = null;
        };
      };
      case (?data) {
        let updatedDocuments = data.documents.clone();
        updatedDocuments.add(document);
        { data with documents = updatedDocuments };
      };
    };

    users.add(caller, userData);
  };

  public query ({ caller }) func getMessages() : async [Message] {
    switch (users.get(caller)) {
      case (null) { [ ] };
      case (?data) { data.messages.toArray().sort() };
    };
  };

  public query ({ caller }) func getDocuments() : async [Document] {
    switch (users.get(caller)) {
      case (null) { [ ] };
      case (?data) {
        data.documents.toArray().sort(Document.compareByTimestamp);
      };
    };
  };

  public query ({ caller }) func getProfile() : async ?UserProfile {
    switch (users.get(caller)) {
      case (null) { null };
      case (?data) { data.profile };
    };
  };

  public shared ({ caller }) func deleteMessage(timestamp : Time.Time) : async () {
    let userData = users.get(caller);
    switch (userData) {
      case (null) { Runtime.trap("User data not found") };
      case (?data) {
        let filteredMessages = data.messages.filter(
          func(msg) {
            msg.timestamp != timestamp;
          }
        );
        users.add(
          caller,
          {
            data with messages = filteredMessages;
          },
        );
      };
    };
  };

  public shared ({ caller }) func deleteDocument(timestamp : Time.Time) : async () {
    let userData = users.get(caller);
    switch (userData) {
      case (null) { Runtime.trap("User data not found") };
      case (?data) {
        let filteredDocuments = data.documents.filter(
          func(doc) {
            doc.timestamp != timestamp;
          }
        );
        users.add(
          caller,
          {
            data with documents = filteredDocuments;
          },
        );
      };
    };
  };
};
