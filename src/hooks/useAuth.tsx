import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAccessToken,
  refreshTokenRequest,
  setAccessToken,
} from "../api/axios";
import { jwtDecode } from "jwt-decode";

export function useAuth() {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ name: string; id: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const isRefreshing = useRef(false);

  useEffect(() => {
    const checkAuth = async () => {
      let token = getAccessToken();

      if (!token && !isRefreshing.current) {
        isRefreshing.current = true;
        try {
          const data = await refreshTokenRequest();
          token = data.accessToken;
          setAccessToken(token);
        } catch (error) {
          setLoading(false);
          if (
            !window.location.pathname.includes("/login") &&
            !window.location.pathname.includes("/signup")
          ) {
            navigate("/login");
          }
          return;
        } finally {
          isRefreshing.current = false;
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
          navigate("/login");
        }
      }

      setLoading(false);
    };

    checkAuth();
  }, [navigate]);

  return { user, loading };
}
