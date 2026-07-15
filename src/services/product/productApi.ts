import axiosInstance from "@/axios/interceptors";

import type { ProductDocument, ProductListResponse, ProductWriteRequest } from "./types";
import { ContentType, type HttpClient, type RequestParams } from "../httpClient";
import type { ProductListResult, ProductPaginationMeta, ProductQueryParams, ProductWritePayload, RawProduct } from "../../types/product";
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

interface ProductDetailApiResponse {
  data?: RawProduct;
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

  const rawItems = Array.isArray(response?.products)
    ? response.products
    : Array.isArray(response?.data)
      ? response.data
      : [];
  const pagination = {
    ...response?.pagination,
    page: response?.page ?? response?.pagination?.page,
    limit: response?.limit ?? response?.pagination?.limit,
    totalPages: response?.totalPages ?? response?.pagination?.totalPages,
    totalItems: response?.totalItems ?? response?.pagination?.totalItems,
    hasNext: response?.hasNext ?? response?.pagination?.hasNext,
    hasPrevious: response?.hasPrevious ?? response?.pagination?.hasPrevious,
    hasNextPage: response?.hasNextPage ?? response?.pagination?.hasNextPage ?? response?.hasNext ?? response?.pagination?.hasNext,
    hasPreviousPage:
      response?.hasPreviousPage ?? response?.pagination?.hasPreviousPage ?? response?.hasPrevious ?? response?.pagination?.hasPrevious,
  };

  return {
    items: rawItems.map(normalizeProduct),
    pagination: getFallbackPagination(rawItems.length, params, pagination),
  };
};

export const getProductById = async (id: string) => {
  const response = (await axiosInstance.get(`/products/${id}`)) as unknown as ProductDetailApiResponse;
  return response?.data ? normalizeProduct(response.data) : null;
};

export const createProduct = async (payload: ProductWritePayload) => {
  const response = (await axiosInstance.post("/products", payload)) as unknown as { data?: RawProduct };
  return response?.data ? normalizeProduct(response.data) : null;
};

export const updateProduct = async (id: string, payload: ProductWritePayload) => {
  const response = (await axiosInstance.put(`/products/${id}`, payload)) as unknown as { data?: RawProduct };
  return response?.data ? normalizeProduct(response.data) : null;
};

export const deleteProduct = async (id: string) => {
  return axiosInstance.delete(`/products/${id}`);
};

