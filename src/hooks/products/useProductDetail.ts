import { useQuery } from "@tanstack/react-query";

import { getProductById } from "../../services/product/productApi";
import { getProductDetailQueryKey } from "./useProducts";

export const useProductDetail = (id?: string) => {
  return useQuery({
    queryKey: getProductDetailQueryKey(id || ""),
    queryFn: () => getProductById(id || ""),
    enabled: Boolean(id),
  });
};
