// src/storage/types.ts
export interface PostType {
  id: number;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  excerpt?: {
    rendered: string;
  };
  date?: string;
  author?: number;
}
