import { pgTable, text, serial, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const proposal_responses = pgTable("proposal_responses", {
  id: serial("id").primaryKey(),
  answer: text("answer").notNull(), // 'YES'
  message: text("message"), // Optional sweet message back
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertProposalResponseSchema = createInsertSchema(proposal_responses).omit({ 
  id: true, 
  createdAt: true 
});

export type ProposalResponse = typeof proposal_responses.$inferSelect;
export type InsertProposalResponse = z.infer<typeof insertProposalResponseSchema>;
