import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import "./index.css";
import { AppRoutes } from "./routes";
import { ErrorBoundaryWrapper } from "@/components/error-boundary-wrapper";
import { env } from "@/config/env";
import { Toaster } from "sonner";

const queryClient = new QueryClient({
  defaultOptions: {},
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      {env.APP_ENV === "development" && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
      <BrowserRouter>
        <ErrorBoundaryWrapper>
          <AppRoutes />
        </ErrorBoundaryWrapper>
      </BrowserRouter>
      <Toaster />
    </QueryClientProvider>
  </StrictMode>
);
