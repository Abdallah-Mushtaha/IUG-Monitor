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
  const isInitialCheck = useRef(true);

  useEffect(() => {
    const checkAuth = async () => {
      if (!isInitialCheck.current) return;

      let token = getAccessToken();

      if (!token) {
        try {
          const data = await refreshTokenRequest();
          token = data.accessToken;
          setAccessToken(token);
        } catch (error) {
          setLoading(false);
          isInitialCheck.current = false;
          if (
            !window.location.pathname.includes("/login") &&
            !window.location.pathname.includes("/signup")
          ) {
            navigate("/login");
          }
          return;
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
      isInitialCheck.current = false;
    };

    checkAuth();
  }, [navigate]);

  return { user, loading };
}
