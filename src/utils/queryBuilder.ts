import type { ProductQueryParams } from "../types/product";

export const buildProductQueryParams = (params: ProductQueryParams) => {
  const query: Record<string, string | number> = {};

  if (params.search?.trim()) {
    query.search = params.search.trim();
  }

  if (params.category) {
    query.category = params.category;
  }

  if (params.brand) {
    query.brand = params.brand;
  }

  if (params.priceMin !== undefined) {
    query.priceMin = params.priceMin;
  }

  if (params.priceMax !== undefined) {
    query.priceMax = params.priceMax;
  }

  if (params.stock) {
    query.stock = params.stock;
  }

  if (params.page !== undefined) {
    query.page = params.page;
  }

  if (params.limit !== undefined) {
    query.limit = params.limit;
  }

  if (params.sort) {
    query.sort = params.sort;
  }

  return query;
};
