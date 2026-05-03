import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/context/ThemeContext";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import type { Role } from "@/types";

import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Dashboard from "@/pages/patient/Dashboard";
import Emergency from "@/pages/patient/Emergency";
import LocationPage from "@/pages/patient/Location";
import SettingsPage from "@/pages/patient/Settings";
import CaretakerDashboard from "@/pages/caretaker/CaretakerDashboard";
import PatientMonitor from "@/pages/caretaker/PatientMonitor";
import AlertFeed from "@/pages/caretaker/AlertFeed";
import CaretakerSettings from "@/pages/caretaker/CaretakerSettings";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

function Protected({ role, children }: { role: Role; children: JSX.Element }) {
  const { session } = useAuth();
  if (!session?.loggedIn) return <Navigate to={`/login?role=${role}`} replace />;
  if (session.role !== role) {
    return <Navigate to={session.role === "patient" ? "/patient/dashboard" : "/caretaker/dashboard"} replace />;
  }
  return children;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner position="top-right" richColors />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route path="/patient/dashboard" element={<Protected role="patient"><Dashboard /></Protected>} />
              <Route path="/patient/emergency" element={<Protected role="patient"><Emergency /></Protected>} />
              <Route path="/patient/location" element={<Protected role="patient"><LocationPage /></Protected>} />
              <Route path="/patient/settings" element={<Protected role="patient"><SettingsPage /></Protected>} />

              <Route path="/caretaker/dashboard" element={<Protected role="caretaker"><CaretakerDashboard /></Protected>} />
              <Route path="/caretaker/monitor" element={<Protected role="caretaker"><PatientMonitor /></Protected>} />
              <Route path="/caretaker/alerts" element={<Protected role="caretaker"><AlertFeed /></Protected>} />
              <Route path="/caretaker/settings" element={<Protected role="caretaker"><CaretakerSettings /></Protected>} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
