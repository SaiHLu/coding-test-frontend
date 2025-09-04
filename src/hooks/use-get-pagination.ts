import { useSearchParams } from "react-router";

export function useGetPagination() {
  const [searchParams] = useSearchParams();
  const offset = parseInt(searchParams.get("offset") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");

  return {
    offset,
    limit,
  };
}
