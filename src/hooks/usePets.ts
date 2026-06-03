import { useMutation, useQuery, type UseQueryResult } from "@tanstack/react-query";
import { type FindPetsByStatusData, type FindPetsByStatusParams, type Pet, OApi } from "@/services";

const useGetPets = (params: FindPetsByStatusParams): UseQueryResult<FindPetsByStatusData> => {
  return useQuery({
    queryKey: ["getPets", params],
    queryFn: () => OApi.pet.findPetsByStatus(params).then((result) => result.data),
  });
};

const useCreatePet = () => {
  return useMutation({
    mutationKey: ["createPets"],
    mutationFn: async (data: Pet) => OApi.pet.addPet(data),
  });
};

export { useGetPets, useCreatePet };
