import { useQuery } from "@tanstack/react-query";

import { getProductSuggestions } from "../../services/product/productApi";

export const PRODUCT_SUGGESTIONS_QUERY_KEY = "product-suggestions";

export const useProductSuggestions = (keyword: string) => {
  const search = keyword.trim();
  return useQuery({
    queryKey: [PRODUCT_SUGGESTIONS_QUERY_KEY, search],
    queryFn: () => getProductSuggestions(search),
    enabled: search.length > 0,
    staleTime: 30_000,
  });
};
