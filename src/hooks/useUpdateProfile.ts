import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { UpdateProfileRequest, UpdateProfileResponse } from "../services/profile/types";
import { OApi } from "../services/apiClient";
import { useAuth } from "../contexts/AuthContext";

export const useUpdateProfile = () => {
  // Hook để cập nhật thông tin user
  const queryClient = useQueryClient(); // lấy ra queryClient để invalidate cache khi cập nhật thành công
  const { saveUserToContext } = useAuth(); // lấy saveUserToContext từ AuthContext để lưu thông tin user mới vào context

  return useMutation({
    // sử dụng useMutation để gọi API cập nhật thông tin user
    mutationFn: (data: UpdateProfileRequest): Promise<UpdateProfileResponse> =>
      OApi.auth.updateProfile(data), // gọi API cập nhật thông tin user
    onSuccess: (response) => {
      saveUserToContext(response);
      queryClient.invalidateQueries({ queryKey: ["userProfile"] }); // invalidate cache của query userProfile để refetch dữ liệu mới
    },
  });
};
