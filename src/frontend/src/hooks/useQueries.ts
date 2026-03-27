import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  type Document,
  DocumentType,
  type Message,
  MessageRole,
} from "../backend.d";
import { useActor } from "./useActor";

export type { Message, Document };
export { DocumentType, MessageRole };

export function useGetMessages() {
  const { actor, isFetching } = useActor();
  return useQuery<Message[]>({
    queryKey: ["messages"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMessages();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddMessage() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      content,
      role,
    }: { content: string; role: MessageRole }) => {
      if (!actor) throw new Error("No actor");
      return actor.addMessage(content, role);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["messages"] }),
  });
}

export function useGetDocuments() {
  const { actor, isFetching } = useActor();
  return useQuery<Document[]>({
    queryKey: ["documents"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDocuments();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddDocument() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      title,
      docType,
      content,
    }: { title: string; docType: DocumentType; content: string }) => {
      if (!actor) throw new Error("No actor");
      return actor.addDocument(title, docType, content);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["documents"] }),
  });
}

export function useDeleteDocument() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (timestamp: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.deleteDocument(timestamp);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["documents"] }),
  });
}
