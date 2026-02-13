import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../services/api";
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
      return jwtDecode(token) as { id: string; name: string; email: string };
    } catch {
      return null;
    }
  };

  const updateProfileMutation = useMutation({
    mutationFn: async (updatedData: { name: string; email: string }) => {
      const currentUser = getStoredUser();
      if (!currentUser?.id) throw new Error("User ID not found");

      const { data } = await api.patch(`/users/${currentUser.id}`, updatedData);
      return data;
    },
    onSuccess: async (updatedUser) => {
      const newToken = await new SignJWT({
        id: updatedUser.id,
        email: updatedUser.email,
        name: updatedUser.name,
      })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("24h")
        .sign(SECRET_KEY);

      localStorage.setItem("token", newToken);
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
    onError: (error: any) => {
      alert("Error: " + (error.response?.data?.message || error.message));
    },
  });

  return {
    user: getStoredUser(),
    updateProfile: updateProfileMutation.mutateAsync,
    isSaving: updateProfileMutation.isPending,
  };
}
