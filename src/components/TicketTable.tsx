// src/components/TicketTable.tsx
// Displays the filtered list of support tickets inside a responsive table.

import type { Ticket, TicketPriority, TicketStatus } from "../types/Ticket";

interface TicketTableProps {
  tickets: Ticket[];
  totalCount: number;
}

// Helper function to return the matching CSS class for a priority badge
function getPriorityBadgeClass(priority: TicketPriority): string {
  if (priority === "High") {
    return "badge badge-priority-high";
  }
  if (priority === "Medium") {
    return "badge badge-priority-medium";
  }
  return "badge badge-priority-low";
}

// Helper function to return the matching CSS class for a status badge
function getStatusBadgeClass(status: TicketStatus): string {
  if (status === "Open") {
    return "badge badge-status-open";
  }
  if (status === "In Progress") {
    return "badge badge-status-progress";
  }
  return "badge badge-status-resolved";
}

// Helper function to format "2026-12-29" into a readable date like "Dec 29, 2026"
function formatDate(dateString: string): string {
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function TicketTable({ tickets, totalCount }: TicketTableProps) {
  return (
    <section className="table-card" aria-label="Support tickets list">
      <div className="table-header">
        <div>
          <h2 className="table-title">Support Tickets</h2>
          <p className="table-subtitle">
            Showing {tickets.length} of {totalCount} tickets
          </p>
        </div>
      </div>

      {/* Show a friendly message if no tickets match the search/filters */}
      {tickets.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state-title">No matching tickets found</p>
          <p className="empty-state-text">
            Try changing your search text or clearing one of the filters.
          </p>
        </div>
      ) : (
        <div className="table-scroll">
          <table className="tickets-table">
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Customer Name</th>
                <th>Subject</th>
                <th>Category</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Created Date</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td className="ticket-id">{ticket.id}</td>
                  <td className="customer-name">{ticket.customerName}</td>
                  <td className="ticket-subject">{ticket.subject}</td>
                  <td>
                    <span className="category-chip">{ticket.category}</span>
                  </td>
                  <td>
                    <span className={getPriorityBadgeClass(ticket.priority)}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td>
                    <span className={getStatusBadgeClass(ticket.status)}>
                      <span className="status-dot" aria-hidden="true" />
                      {ticket.status}
                    </span>
                  </td>
                  <td className="created-date">{formatDate(ticket.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default TicketTable;

