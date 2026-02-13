import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { ROUTE_PATHS } from "@/lib/index";
import { Layout } from "@/components/Layout";
import Home from "@/pages/Home";
import Poetry from "@/pages/Poetry";
import Thoughts from "@/pages/Thoughts";
import About from "@/pages/About";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <HashRouter>
          <Layout>
            <Routes>
              <Route 
                path={ROUTE_PATHS.HOME} 
                element={<Home />} 
              />
              <Route 
                path={ROUTE_PATHS.POETRY} 
                element={<Poetry />} 
              />
              <Route 
                path={ROUTE_PATHS.THOUGHTS} 
                element={<Thoughts />} 
              />
              <Route 
                path={ROUTE_PATHS.ABOUT} 
                element={<About />} 
              />
              <Route 
                path="*" 
                element={
                  <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
                    <h1 className="text-4xl font-serif text-muted-foreground">404</h1>
                    <p className="font-mono text-sm uppercase tracking-widest opacity-50">The haze has swallowed this page</p>
                  </div>
                } 
              />
            </Routes>
          </Layout>
        </HashRouter>
        <Toaster 
          position="bottom-right" 
          expand={false} 
          richColors 
          theme="dark" 
          toastOptions={{
            className: "font-sans border-border bg-card/80 backdrop-blur-xl",
          }}
        />
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;