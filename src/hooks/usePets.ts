import { useMutation, useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { Product } from "@/services";

const useGetPets = (): UseQueryResult<Product[]> => {
  return useQuery({
    queryKey: ["getPets"],
    queryFn: () => Promise.resolve([]),
    enabled: false,
  });
};

const useCreatePet = () => {
  return useMutation({
    mutationKey: ["createPets"],
    mutationFn: async (data: Product) => data,
  });
};

export { useGetPets, useCreatePet };
