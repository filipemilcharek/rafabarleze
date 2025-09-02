import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import LinkTree from "./pages/LinkTree";
import PapelDoNutricionista from "./pages/landing-pages/PapelDoNutricionista"
import Metodo from "./pages/landing-pages/Metodo";
import EbookCorrida from "./pages/landing-pages/EbookCorrida";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/linktree" element={<LinkTree />} />
          <Route path="/metodo" element={<Metodo />} />
          <Route path="/papel-do-nutri" element={<PapelDoNutricionista />} />
          <Route path="/ebook-corrida" element={<EbookCorrida />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
