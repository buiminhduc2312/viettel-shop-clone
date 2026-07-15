import { useQuery } from "@tanstack/react-query";

import type { ProductListResult, ProductQueryParams } from "../../types/product";
import { getProducts } from "../../services/product/productApi";

export const PRODUCT_QUERY_KEY = "products";
export const PRODUCT_DETAIL_QUERY_KEY = "product-detail";
export const getProductDetailQueryKey = (id: string) => [PRODUCT_DETAIL_QUERY_KEY, id] as const;

interface UseProductsOptions {
  fetchAllPages?: boolean;
}

const getAllProducts = async (params: ProductQueryParams): Promise<ProductListResult> => {
  const firstPage = await getProducts({
    ...params,
    page: 1,
  });

  const totalPages = firstPage.pagination.totalPages;

  if (totalPages <= 1) {
    return firstPage;
  }

  const remainingPages = await Promise.all(
    Array.from({ length: totalPages - 1 }, (_, index) =>
      getProducts({
        ...params,
        page: index + 2,
        limit: firstPage.pagination.limit,
      })
    )
  );

  const items = [firstPage, ...remainingPages].flatMap((page) => page.items);

  return {
    items,
    pagination: {
      page: 1,
      limit: firstPage.pagination.limit,
      totalPages: firstPage.pagination.totalPages,
      totalItems: firstPage.pagination.totalItems,
      hasNext: false,
      hasPrevious: false,
      hasNextPage: false,
      hasPreviousPage: false,
    },
  };
};

export const useProducts = (params: ProductQueryParams, options?: UseProductsOptions) => {
  return useQuery<ProductListResult>({
    queryKey: [PRODUCT_QUERY_KEY, params, options?.fetchAllPages ?? false],
    queryFn: () => (options?.fetchAllPages ? getAllProducts(params) : getProducts(params)),
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
};
