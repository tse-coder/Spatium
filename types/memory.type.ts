import { Coordinates } from "./location.type";

export type MemoryVisibility = 'private' | 'friends' | 'public';

export type MemoryBlockType = 'text' | 'image' | 'voice';

export type MemoryBlock = {
  id: string;
  type: MemoryBlockType;
  order: number; // ensures scroll sequence
  textContent?: string;
  mediaUrl?: string; // image or voice
  duration?: number; // for voice
  createdAt: string;
};

export type Memory = {
  id: string;
  userId: string;
  title?: string;
  location: Coordinates;
  blocks: MemoryBlock[];
  visibility: "private" | "friends" | "public";
  tags?: string[];
  createdAt: string;
  updatedAt: string;
};