import { ErrorBoundary, type FallbackProps } from "react-error-boundary";
import { Button } from "./ui/button";

export function ErrorBoundaryWrapper({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  return (
    <ErrorBoundary
      fallbackRender={fallbackRender}
      onReset={(details) => {
        console.log("Resetting state", details);
      }}
    >
      {children}
    </ErrorBoundary>
  );
}

function fallbackRender({ error, resetErrorBoundary }: FallbackProps) {
  return (
    <div
      role="alert"
      className="flex flex-col justify-center items-center gap-4 w-full h-screen"
    >
      <p>Something went wrong:</p>
      {error && <pre className="text-red-600">{error.message}</pre>}
      <Button variant="destructive" onClick={resetErrorBoundary}>
        Try again
      </Button>
    </div>
  );
}
