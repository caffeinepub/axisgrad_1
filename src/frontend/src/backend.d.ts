import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface Document {
    title: string;
    content: string;
    timestamp: Time;
    docType: DocumentType;
}
export interface Message {
    content: string;
    role: MessageRole;
    timestamp: Time;
}
export interface AcademicBackground {
    ieltsScore: number;
    cgpa: number;
    university: string;
    specialization: string;
    certifications: Array<string>;
    toeflScore: number;
    greScore: number;
}
export interface UserProfile {
    coapplicant?: string;
    additionalDocuments: string;
    loans: string;
    experience: boolean;
    preferredCountries: Array<string>;
    suburbanPreference: string;
    intake: string;
    academicBackground: AcademicBackground;
    workExperienceFuture: string;
    spouse?: string;
    offerLetterStatus: string;
    workExperienceYears: string;
    budget: Budget;
    scholarships: string;
    countryStateOptions: Array<[string, Array<string>]>;
    workExperienceWithStudying: string;
}
export interface Budget {
    currency: string;
    range: string;
}
export enum DocumentType {
    lor = "lor",
    sop = "sop"
}
export enum MessageRole {
    user = "user",
    assistant = "assistant"
}
export interface backendInterface {
    addDocument(title: string, docType: DocumentType, content: string): Promise<void>;
    addMessage(content: string, role: MessageRole): Promise<void>;
    deleteDocument(timestamp: Time): Promise<void>;
    deleteMessage(timestamp: Time): Promise<void>;
    getDocuments(): Promise<Array<Document>>;
    getMessages(): Promise<Array<Message>>;
    getProfile(): Promise<UserProfile | null>;
    upsertProfile(profile: UserProfile): Promise<void>;
}
