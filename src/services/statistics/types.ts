export interface StatisticsOverview {
  totalProducts: number;
  totalUsers: number;
  totalOrders: number;
  totalReviews: number;
  totalRevenue: number;
  completedOrders: number;
}

export interface TopRatedProductStatistic {
  _id: string;
  name: string;
  image: string;
  averageRating: number;
  totalReviews: number;
}

export interface TopWishlistProductStatistic {
  _id: string;
  name: string;
  image: string;
  wishlistCount: number;
}

export interface StatisticsResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}
