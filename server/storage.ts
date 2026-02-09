import { db } from "./db";
import {
  proposal_responses,
  type InsertProposalResponse,
  type ProposalResponse
} from "@shared/schema";

export interface IStorage {
  createResponse(response: InsertProposalResponse): Promise<ProposalResponse>;
  getResponses(): Promise<ProposalResponse[]>;
}

export class DatabaseStorage implements IStorage {
  async createResponse(response: InsertProposalResponse): Promise<ProposalResponse> {
    const [result] = await db.insert(proposal_responses).values(response).returning();
    return result;
  }

  async getResponses(): Promise<ProposalResponse[]> {
    return await db.select().from(proposal_responses);
  }
}

export const storage = new DatabaseStorage();
