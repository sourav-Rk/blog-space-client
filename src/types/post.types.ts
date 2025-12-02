export interface PostAuthor {
  _id: string;
  name: string;
}

export interface Post {
  _id: string;
  title: string;
  content: string;
  imageUrl: string;
  author: PostAuthor;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePostData {
  title: string;
  content: string;
  image: File;
}

export interface UpdatePostData {
  title?: string;
  content?: string;
  image?: File;
}

export interface Pagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}
