import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";

export const DOCUMENTS_QUERY_KEY = ["documents"];

export function useDocuments() {
  const query = useQuery({
    queryKey: DOCUMENTS_QUERY_KEY,
    queryFn: () => base44.entities.Document.list(),
  });

  return {
    documents: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}
