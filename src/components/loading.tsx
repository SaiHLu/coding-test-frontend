import { Skeleton } from "./ui/skeleton";

export function Loading() {
  return (
    <section className="flex flex-col justify-center items-center space-y-3 p-4 w-full h-screen">
      <Skeleton className="rounded-xl w-full max-w-5xl h-[40vh]" />
      <div className="space-y-2 w-full max-w-5xl">
        <Skeleton className="w-full max-w-[250px] h-4" />
        <Skeleton className="w-full max-w-[200px] h-4" />
      </div>
    </section>
  );
}
