import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getAccessToken } from "../services/axiosInstance";
import { refreshTokenRequest } from "../services/authService";
import { jwtDecode } from "jwt-decode";

export function useAuth() {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ name: string; id: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const isChecking = useRef(false);

  useEffect(() => {
    const checkAuth = async () => {
      if (isChecking.current) return;
      isChecking.current = true;

      let token = getAccessToken();

      if (!token) {
        try {
          const data = await refreshTokenRequest();
          token = data.accessToken;
        } catch (error) {
          token = null;
        }
      }

      if (token) {
        try {
          const decoded: any = jwtDecode(token);
          setUser({
            name: decoded.name || decoded.email?.split("@")[0] || "User",
            id: (decoded.sub || decoded.id) as string,
          });
        } catch (error) {
          console.error("Token decode error");
        }
      } else {
        const currentPath = window.location.pathname;
        const isPublicPath =
          currentPath === "/" ||
          currentPath === "/login" ||
          currentPath === "/signup" ||
          currentPath.includes("/forgot-password");

        if (!isPublicPath) {
          navigate("/login");
        }
      }

      setLoading(false);
    };

    checkAuth();
  }, [navigate]);

  return { user, loading };
}
