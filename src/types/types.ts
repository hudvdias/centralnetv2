export type Database = {
  categories: Category[];
  posts: Post[];
};

export type Category = {
  id: string;
  title: string;
};

export type Post = {
  id: string;
  categoryId: string;
  title: string;
  content: string;
  date?: string;
  document?: string;
};
