export interface ReviewUser {
  _id?: string;
  username?: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  avatar?: string;
}

export interface ReviewDocument {
  _id?: string;
  userId: string | ReviewUser;
  productId: string;
  rating: number;
  comment: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateReviewRequest {
  productId: string;
  rating: number;
  comment: string;
}

export interface UpdateReviewRequest {
  rating?: number;
  comment?: string;
}

export interface ReviewResponse {
  success: boolean;
  message?: string;
  data: ReviewDocument;
}

export interface ReviewListResponse {
  success: boolean;
  message?: string;
  data: ReviewDocument[];
}
