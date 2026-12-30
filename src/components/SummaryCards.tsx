// src/components/SummaryCards.tsx
// Displays the 4 top KPI cards showing key ticket statistics.

import type { TicketStats } from "../types/Ticket";

// Props accepted by the SummaryCards component
interface SummaryCardsProps {
  stats: TicketStats;
}

function SummaryCards({ stats }: SummaryCardsProps) {
  // Store card details in an array so we can render them with .map()
  const cards = [
    {
      label: "Total Tickets",
      value: stats.totalTickets,
      description: "All recorded requests",
      className: "card-total",
      icon: "📋",
    },
    {
      label: "Open Tickets",
      value: stats.openTickets,
      description: "Waiting for a response",
      className: "card-open",
      icon: "🕒",
    },
    {
      label: "Resolved Tickets",
      value: stats.resolvedTickets,
      description: "Successfully completed",
      className: "card-resolved",
      icon: "✅",
    },
    {
      label: "High Priority Tickets",
      value: stats.highPriorityTickets,
      description: "Need urgent attention",
      className: "card-high",
      icon: "⚠️",
    },
  ];

  return (
    <section className="summary-grid" aria-label="Ticket summary statistics">
      {cards.map((card) => (
        <div key={card.label} className={`summary-card ${card.className}`}>
          <div className="summary-card-top">
            <span className="summary-label">{card.label}</span>
            <span className="summary-icon" aria-hidden="true">
              {card.icon}
            </span>
          </div>
          <p className="summary-value">{card.value}</p>
          <p className="summary-description">{card.description}</p>
        </div>
      ))}
    </section>
  );
}

export default SummaryCards;

