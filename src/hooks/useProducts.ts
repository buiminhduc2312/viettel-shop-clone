import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { Product } from "../types";
import { getProducts } from "../services/product/productApi";

const useGetProducts = (): UseQueryResult<Product[]> => {
  return useQuery({
    queryKey: ["getProducts"],
    queryFn: async () => {
      const response = await getProducts();
      return response.items;
    },
  });
};

export { useGetProducts };
