export interface BlogPost {
  id: string;
  slug: string;
  category: string;
  title: string;
  desc: string;
  content: string;
  date: string;
  author: string;
  readTime: string;
  image: string;
  isPublished?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export type BlogCategory = 
  | "Development"
  | "Health"
  | "Training"
  | "Academy"
  | "Tips & Safety"
  | "Events & News";
