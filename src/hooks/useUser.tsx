import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/axios";
import { jwtDecode } from "jwt-decode";
import { SignJWT } from "jose";

export function useUser() {
  const queryClient = useQueryClient();

  const SECRET_KEY = new TextEncoder().encode(
    "your-256-bit-secret-key-here-minimum-32-chars",
  );

  const getStoredUser = () => {
    const token = localStorage.getItem("token");
    if (!token) return null;

    try {
      return jwtDecode(token) as any;
    } catch {
      return null;
    }
  };

  const userQuery = useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      return getStoredUser();
    },
    staleTime: 1000 * 60 * 5,
  });

  const updateProfileMutation = useMutation({
    mutationFn: async (updatedData: any) => {
      const currentUser = userQuery.data;
      if (!currentUser?.id) throw new Error("User ID not found");

      const { data } = await api.patch(`/users/${currentUser.id}`, updatedData);

      return data;
    },

    onSuccess: async (updatedUser) => {
      const newToken = await new SignJWT({ ...updatedUser })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("24h")
        .sign(SECRET_KEY);

      localStorage.setItem("token", newToken);

      queryClient.setQueryData(["user"], updatedUser);
    },

    onError: (error: any) => {
      alert(
        "خطأ في التحديث: " + (error.response?.data?.message || error.message),
      );
    },
  });

  return {
    user: userQuery.data,
    updateProfile: updateProfileMutation.mutateAsync,
    isSaving: updateProfileMutation.isPending,
  };
}
