import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { updateStudentProfile, getAllStudents } from "../api/axios";
import { jwtDecode } from "jwt-decode";

export function useUser() {
  const queryClient = useQueryClient();

  const fetchUserData = async () => {
    const token = localStorage.getItem("accessToken");
    if (!token) return null;

    try {
      const decoded: any = jwtDecode(token);
      const userEmail = decoded.email || decoded.unique_name || decoded.name;

      console.log(" Fetching data for email:", userEmail);

      const allStudents = await getAllStudents();
      const currentUser = allStudents.find((s: any) => s.email === userEmail);

      if (currentUser) {
        console.log("✅ User found in database:", currentUser);
        localStorage.setItem("activeStudentId", currentUser.id);

        return {
          ...decoded,
          ...currentUser,
          studentId: currentUser.id,
        };
      }

      console.warn(" User not found in list, using token data only.");
      return decoded;
    } catch (error) {
      console.error(" Error fetching user data:", error);
      return null;
    }
  };

  const userQuery = useQuery({
    queryKey: ["user"],
    queryFn: fetchUserData,
    staleTime: 1000 * 60 * 5,
  });

  const setCorrectStudentId = (id: string) => {
    localStorage.setItem("activeStudentId", id);
    queryClient.invalidateQueries({ queryKey: ["user"] });
  };

  const updateProfileMutation = useMutation({
    mutationFn: async (updatedData: any) => {
      const targetId = userQuery.data?.id;

      console.log(" Sending PUT request to ID:", targetId);
      console.log(" Payload:", updatedData);

      if (!targetId) throw new Error("Student ID (targetId) is missing");

      return await updateStudentProfile(targetId, updatedData);
    },
    onSuccess: () => {
      console.log(" Profile updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
    onError: (error: any) => {
      console.error(" Mutation Error:", error);
    },
  });

  return {
    user: userQuery.data,
    updateProfile: updateProfileMutation.mutateAsync,
    isSaving: updateProfileMutation.isPending,
    setCorrectStudentId,
  };
}
