import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Lapor from "./pages/Lapor";
import Konsultasi from "./pages/Konsultasi";
import Edukasi from "./pages/Edukasi";
import Statistik from "./pages/Statistik";
import KonselorDashboard from "./pages/KonselorDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/lapor" element={<Lapor />} />
          <Route path="/konsultasi" element={<Konsultasi />} />
          <Route path="/edukasi" element={<Edukasi />} />
          <Route path="/statistik" element={<Statistik />} />
          <Route path="/konselor" element={<KonselorDashboard />} />
          <Route path="/konselor/*" element={<KonselorDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
