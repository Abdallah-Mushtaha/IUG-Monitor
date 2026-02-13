import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { jwtVerify } from "jose";

export function useAuth() {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ name: string; id: string } | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }
      try {
        const secret = new TextEncoder().encode(
          "your-256-bit-secret-key-here-minimum-32-chars",
        );
        const { payload } = await jwtVerify(token, secret);
        setUser({
          name: payload.name as string,
          id: (payload.sub || payload.id) as string,
        });
      } catch (error) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    };
    checkAuth();
  }, [navigate]);

  return user;
}
