import { useMutation, useQuery } from "@tanstack/react-query";
import { api, type InsertProposalResponse } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useProposalStatus() {
  return useQuery({
    queryKey: [api.proposal.get.path],
    queryFn: async () => {
      const res = await fetch(api.proposal.get.path);
      if (!res.ok) throw new Error("Failed to fetch status");
      return api.proposal.get.responses[200].parse(await res.json());
    },
  });
}

export function useSubmitProposal() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: InsertProposalResponse) => {
      const validated = api.proposal.submit.input.parse(data);
      const res = await fetch(api.proposal.submit.path, {
        method: api.proposal.submit.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.proposal.submit.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to submit response");
      }
      return api.proposal.submit.responses[201].parse(await res.json());
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again, my love.",
        variant: "destructive",
      });
    },
  });
}
