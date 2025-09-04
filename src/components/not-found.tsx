import { Button } from "@/components/ui/button";

export function NotFound() {
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <h1 className="font-bold text-red-500 text-4xl">404</h1>
      <p className="mt-4 text-lg">Page Not Found</p>
      <p className="mt-2 text-gray-500">
        The page you are looking for does not exist.
      </p>

      <Button asChild className="mt-6">
        <a href="/">Go to Home</a>
      </Button>
    </div>
  );
}
