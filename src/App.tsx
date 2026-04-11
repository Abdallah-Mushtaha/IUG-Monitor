import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { DashboardProvider } from "./contexts/DashboardContext";
import Landing from "./pages/Landing";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";
import ForgotPassword from "./pages/ForgotPassword";
import Analytical from "./pages/Analytical";
import { ToastContainer } from "react-toastify";
import { useEffect, useState } from "react";
import { refreshTokenRequest } from "./services/authService";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      staleTime: 0,
    },
  },
});

function App() {
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      try {
        await refreshTokenRequest();
      } catch (e) {
        console.warn("No active session found");
      } finally {
        setIsAuthReady(true);
      }
    };

    initAuth();
  }, []);

  if (!isAuthReady) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <DashboardProvider>
          <ToastContainer
            position="top-left"
            autoClose={5000}
            rtl={true}
            theme="light"
          />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/Analytical" element={<Analytical />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="*" element={<Landing />} />
          </Routes>
        </DashboardProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
