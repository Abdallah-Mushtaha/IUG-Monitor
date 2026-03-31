import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  updateStudentProfile,
  getAllStudents,
  getStudentById,
} from "../api/axios";
import { jwtDecode } from "jwt-decode";

export function useUser() {
  const queryClient = useQueryClient();

  const fetchUserData = async () => {
    const token = localStorage.getItem("accessToken");
    if (!token) return null;

    try {
      const decoded: any = jwtDecode(token);
      const userEmail = decoded.email || decoded.unique_name || decoded.name;

      const allStudents = await getAllStudents();
      const currentUser = allStudents.find((s: any) => s.email === userEmail);

      if (currentUser) {
        const fullProfile = await getStudentById(currentUser.id);
        localStorage.setItem("activeStudentId", fullProfile.id);

        return {
          ...decoded,
          ...fullProfile,
          id: fullProfile.id,
        };
      }

      return null;
    } catch (error) {
      console.error(error);
      return null;
    }
  };

  const userQuery = useQuery({
    queryKey: ["user"],
    queryFn: fetchUserData,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
    retry: false,
  });

  const updateProfileMutation = useMutation({
    mutationFn: async (updatedData: any) => {
      const targetId =
        userQuery.data?.id || localStorage.getItem("activeStudentId");
      if (!targetId) throw new Error("Student ID is missing");
      return await updateStudentProfile(targetId, updatedData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });

  return {
    user: userQuery.data,
    updateProfile: updateProfileMutation.mutateAsync,
    isSaving: updateProfileMutation.isPending,
    isLoading: userQuery.isLoading,
  };
}
