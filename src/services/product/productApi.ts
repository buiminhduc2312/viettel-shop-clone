import axiosInstance from "@/axios/interceptors";

import type { ProductDocument, ProductListResponse, ProductWriteRequest } from "./types";
import { ContentType, type HttpClient, type RequestParams } from "../httpClient";
import type {
  ProductListResult,
  ProductPaginationMeta,
  ProductQueryParams,
  ProductWritePayload,
  RawProduct,
} from "../../types/product";
import { buildProductQueryParams } from "../../utils/queryBuilder";
import { normalizeProduct } from "./productMapper";

interface ProductApiResponse {
  products?: RawProduct[];
  data?: RawProduct[];
  pagination?: Partial<ProductPaginationMeta>;
  page?: number;
  limit?: number;
  totalPages?: number;
  totalItems?: number;
  hasNext?: boolean;
  hasPrevious?: boolean;
  hasNextPage?: boolean;
  hasPreviousPage?: boolean;
}

const unwrapApiResponse = (response: ProductApiResponse | { data?: ProductApiResponse }) => {
  // Kiểm tra dữ liệu trả về từ backend dù HTTP client đã bóc lớp data hay chưa.
  const nestedResponse = response?.data;
  if (nestedResponse && !Array.isArray(nestedResponse)) {
    return nestedResponse;
  }
  return response as ProductApiResponse;
};

interface ProductDetailApiResponse {
  data?: RawProduct;
  product?: RawProduct;
}

export const createProductApi = <SecurityDataType>(http: HttpClient<SecurityDataType>) => ({
  getProducts: (params: RequestParams = {}) =>
    http.request<ProductListResponse, any>({
      path: `/products`,
      method: "GET",
      format: "json",
      ...params,
    }),

  createProduct: (body: ProductWriteRequest, params: RequestParams = {}) =>
    http.request<{ success: boolean; message?: string; data?: ProductDocument }, any>({
      path: `/products`,
      method: "POST",
      body,
      type: ContentType.Json,
      format: "json",
      ...params,
    }),

  updateProduct: (id: string, body: ProductWriteRequest, params: RequestParams = {}) =>
    http.request<{ success: boolean; message?: string; data?: ProductDocument }, any>({
      path: `/products/${id}`,
      method: "PUT",
      body,
      type: ContentType.Json,
      format: "json",
      ...params,
    }),

  deleteProduct: (id: string, params: RequestParams = {}) =>
    http.request<{ success: boolean; message?: string }, any>({
      path: `/products/${id}`,
      method: "DELETE",
      format: "json",
      ...params,
    }),
});

const getFallbackPagination = (
  itemCount: number,
  params: ProductQueryParams,
  responsePagination?: Partial<ProductPaginationMeta>
): ProductPaginationMeta => ({
  page: responsePagination?.page ?? params.page ?? 1,
  limit: responsePagination?.limit ?? params.limit ?? (itemCount || 1),
  totalPages: responsePagination?.totalPages ?? 1,
  totalItems: responsePagination?.totalItems ?? itemCount,
  hasNext: responsePagination?.hasNext ?? responsePagination?.hasNextPage ?? false,
  hasPrevious: responsePagination?.hasPrevious ?? responsePagination?.hasPreviousPage ?? false,
  hasNextPage: responsePagination?.hasNextPage ?? responsePagination?.hasNext ?? false,
  hasPreviousPage: responsePagination?.hasPreviousPage ?? responsePagination?.hasPrevious ?? false,
});

export const getProducts = async (params: ProductQueryParams = {}): Promise<ProductListResult> => {
  const response = (await axiosInstance.get("/products", {
    params: buildProductQueryParams(params),
  })) as unknown as ProductApiResponse;

  export const getProductSuggestions = async (search: string): Promise<ProductListResult> => {
    const keyword = search.trim();

    if (!keyword) {
      return {
        items: [],
        pagination: getFallbackPagination(0, {
          page: 1,
          limit: 5,
        }),
      };
    }

    return getProducts({
      search: keyword,
      page: 1,
      limit: 5,
    });
  };

  const payload = unwrapApiResponse(response);
  const rawItems = Array.isArray(payload?.products)
    ? payload.products
    : Array.isArray(payload?.data)
      ? payload.data
      : [];
  const pagination = {
    ...payload?.pagination,
    page: payload?.page ?? payload?.pagination?.page,
    limit: payload?.limit ?? payload?.pagination?.limit,
    totalPages: payload?.totalPages ?? payload?.pagination?.totalPages,
    totalItems: payload?.totalItems ?? payload?.pagination?.totalItems,
    hasNext: payload?.hasNext ?? payload?.pagination?.hasNext,
    hasPrevious: payload?.hasPrevious ?? payload?.pagination?.hasPrevious,
    hasNextPage:
      payload?.hasNextPage ??
      payload?.pagination?.hasNextPage ??
      payload?.hasNext ??
      payload?.pagination?.hasNext,
    hasPreviousPage:
      payload?.hasPreviousPage ??
      payload?.pagination?.hasPreviousPage ??
      payload?.hasPrevious ??
      payload?.pagination?.hasPrevious,
  };

  return {
    items: rawItems.map(normalizeProduct),
    pagination: getFallbackPagination(rawItems.length, params, pagination),
  };
};

export const getProductById = async (id: string) => {
  const response = (await axiosInstance.get(
    `/products/${id}`
  )) as unknown as ProductDetailApiResponse;
  // Kiểm tra dữ liệu trả về từ backend ở cả hai dạng data và product.
  const rawProduct = response?.data ?? response?.product;
  return rawProduct ? normalizeProduct(rawProduct) : null;
};

export const createProduct = async (payload: ProductWritePayload) => {
  const response = (await axiosInstance.post("/products", payload)) as unknown as {
    data?: RawProduct;
  };
  return response?.data ? normalizeProduct(response.data) : null;
};

export const updateProduct = async (id: string, payload: ProductWritePayload) => {
  const response = (await axiosInstance.put(`/products/${id}`, payload)) as unknown as {
    data?: RawProduct;
  };
  return response?.data ? normalizeProduct(response.data) : null;
};

export const deleteProduct = async (id: string) => {
  return axiosInstance.delete(`/products/${id}`);
};
