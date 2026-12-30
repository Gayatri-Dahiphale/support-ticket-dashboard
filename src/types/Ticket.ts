// src/types/Ticket.ts
// This file defines the TypeScript types used across the entire app.
// Using string union types makes sure only valid values are allowed.

// Allowed ticket categories
export type TicketCategory = "Account" | "Billing" | "Technical";

// Allowed ticket priority levels
export type TicketPriority = "High" | "Medium" | "Low";

// Allowed ticket statuses
export type TicketStatus = "Open" | "In Progress" | "Resolved";

// Main interface describing the shape of a single support ticket
export interface Ticket {
  id: string;
  customerName: string;
  subject: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: string;
}

// Interface for the calculated numbers shown in the summary cards
export interface TicketStats {
  totalTickets: number;
  openTickets: number;
  resolvedTickets: number;
  highPriorityTickets: number;
}

