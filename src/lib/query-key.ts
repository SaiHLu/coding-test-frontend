export function generateQueryKey(baseKey: string) {
  const all = [baseKey] as const;

  return {
    all,
    lists: () => [...all, "list"] as const,
    list: (filters: string) => [...all, "list", { filters }] as const,
    details: () => [...all, "detail"] as const,
    detail: (id: string) => [...all, "detail", id] as const,
  };
}
