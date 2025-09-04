import { generateQueryKey } from "@/lib/query-key";
import { useQuery } from "@tanstack/react-query";
import { getWasteById } from "../services/get-waste-by-id";

export function useGetWasteById(id: number) {
  return useQuery({
    queryKey: generateQueryKey("wastes").detail(id.toString()),
    queryFn: () => getWasteById(id),
    enabled: !!id,
  });
}
