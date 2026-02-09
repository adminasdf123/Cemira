import { z } from 'zod';
import { insertProposalResponseSchema, proposal_responses } from './schema';

export const api = {
  proposal: {
    submit: {
      method: 'POST' as const,
      path: '/api/proposal/respond' as const,
      input: insertProposalResponseSchema,
      responses: {
        201: z.custom<typeof proposal_responses.$inferSelect>(),
        400: z.object({ message: z.string() }),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/proposal/status' as const,
      responses: {
        200: z.array(z.custom<typeof proposal_responses.$inferSelect>()),
      },
    }
  }
};
