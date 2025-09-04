import { generateQueryKey } from "@/lib/query-key";
import { useQuery } from "@tanstack/react-query";
import { getCompanyById } from "../services/get-company-by-id";

export function useGetCompanyById(id: number) {
  return useQuery({
    queryKey: generateQueryKey("companies").list(id.toString()),
    queryFn: () => getCompanyById(id),
  });
}
