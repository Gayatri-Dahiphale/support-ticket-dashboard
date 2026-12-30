// src/components/Dashboard.tsx
// Main dashboard component that fetches tickets, calculates stats,
// manages search/filter state, and renders the layout with sidebar navigation.

import { useEffect, useState } from "react";
import type { Ticket, TicketStats } from "../types/Ticket";
// Vite's "?url" suffix gives us the right URL for tickets.json
// in both development mode (npm run dev) and production builds (npm run build).
import ticketsDataUrl from "../data/tickets.json?url";
import SummaryCards from "./SummaryCards";
import Filters from "./Filters";
import TicketTable from "./TicketTable";

// Function to calculate summary statistics from the full list of tickets
function calculateTicketStats(tickets: Ticket[]): TicketStats {
  const totalTickets = tickets.length;
  const openTickets = tickets.filter((ticket) => ticket.status === "Open").length;
  const resolvedTickets = tickets.filter(
    (ticket) => ticket.status === "Resolved"
  ).length;
  const highPriorityTickets = tickets.filter(
    (ticket) => ticket.priority === "High"
  ).length;

  return {
    totalTickets,
    openTickets,
    resolvedTickets,
    highPriorityTickets,
  };
}

// Function to filter tickets based on search text and selected dropdowns
function filterTickets(
  tickets: Ticket[],
  searchQuery: string,
  category: string,
  priority: string,
  status: string
): Ticket[] {
  const normalizedSearch = searchQuery.trim().toLowerCase();

  return tickets.filter((ticket) => {
    // Check if search text matches either customer name or subject
    const matchesSearch =
      normalizedSearch === "" ||
      ticket.customerName.toLowerCase().includes(normalizedSearch) ||
      ticket.subject.toLowerCase().includes(normalizedSearch);

    // Check dropdown filters ("All" means do not filter by that field)
    const matchesCategory =
      category === "All" || ticket.category === category;
    const matchesPriority =
      priority === "All" || ticket.priority === priority;
    const matchesStatus = status === "All" || ticket.status === status;

    return matchesSearch && matchesCategory && matchesPriority && matchesStatus;
  });
}

// Helper to highlight the sidebar link that matches the active filter
function getActiveSidebarItem(status: string, priority: string): string {
  if (priority === "High" && status === "All") {
    return "High Priority";
  }
  if (status === "Open" || status === "In Progress" || status === "Resolved") {
    return status;
  }
  return "All";
}

function Dashboard() {
  // State for fetched ticket data, loading status, and any error message
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>("");

  // State for search text and dropdown filters
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedPriority, setSelectedPriority] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  // State to retry fetching if the user clicks "Try Again" after an error
  const [reloadCount, setReloadCount] = useState<number>(0);

  // Fetch tickets from the local JSON file when the component first loads
  useEffect(() => {
    async function loadTickets() {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const response = await fetch(ticketsDataUrl);

        // fetch() does not throw on HTTP errors like 404, so check response.ok
        if (!response.ok) {
          throw new Error(`Failed to load tickets (HTTP ${response.status}).`);
        }

        const data: Ticket[] = await response.json();
        setTickets(data);
      } catch (error) {
        if (error instanceof Error) {
          setErrorMessage(error.message);
        } else {
          setErrorMessage("Something went wrong while loading support tickets.");
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadTickets();
  }, [reloadCount]);

  // Calculate summary card numbers and counts for sidebar badges
  const stats = calculateTicketStats(tickets);
  const inProgressCount = tickets.filter(
    (ticket) => ticket.status === "In Progress"
  ).length;

  // Apply search and dropdown filters to get the visible tickets
  const filteredTickets = filterTickets(
    tickets,
    searchQuery,
    selectedCategory,
    selectedPriority,
    selectedStatus
  );

  // Reset all filters back to their default values
  function handleResetFilters() {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedPriority("All");
    setSelectedStatus("All");
  }

  // Handle sidebar link clicks as quick shortcuts for common views
  function handleSidebarClick(view: string) {
    setSearchQuery("");
    setSelectedCategory("All");

    if (view === "All") {
      setSelectedStatus("All");
      setSelectedPriority("All");
    } else if (view === "High Priority") {
      setSelectedStatus("All");
      setSelectedPriority("High");
    } else {
      setSelectedStatus(view);
      setSelectedPriority("All");
    }
  }

  const activeItem = getActiveSidebarItem(selectedStatus, selectedPriority);

  // Sidebar navigation items with live counts
  const navItems = [
    { key: "All", label: "All Tickets", count: stats.totalTickets },
    { key: "Open", label: "Open Tickets", count: stats.openTickets },
    { key: "In Progress", label: "In Progress", count: inProgressCount },
    { key: "Resolved", label: "Resolved", count: stats.resolvedTickets },
    {
      key: "High Priority",
      label: "High Priority",
      count: stats.highPriorityTickets,
    },
  ];

  return (
    <div className="dashboard-layout">
      {/* Left Navigation Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo" aria-hidden="true">
            HD
          </div>
          <div>
            <p className="brand-name">HelpDesk</p>
            <p className="brand-subtitle">Support Console</p>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Ticket views">
          <p className="sidebar-section-title">Views</p>
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`nav-link ${activeItem === item.key ? "nav-link-active" : ""}`}
              onClick={() => handleSidebarClick(item.key)}
            >
              <span>{item.label}</span>
              <span className="nav-count">{item.count}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p className="sidebar-footer-title">Workspace</p>
          <p className="sidebar-footer-text">Customer Support Team</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="page-header">
          <div>
            <h1 className="page-title">Support Ticket Dashboard</h1>
            <p className="page-subtitle">
              Track, search, and monitor customer support requests in one place.
            </p>
          </div>
        </header>

        {/* Show loading message while fetching JSON data */}
        {isLoading && (
          <div className="state-box" role="status">
            <div className="spinner" aria-hidden="true" />
            <p className="state-title">Loading support tickets...</p>
            <p className="state-text">Fetching the latest records from tickets.json.</p>
          </div>
        )}

        {/* Show error message if fetch fails */}
        {!isLoading && errorMessage !== "" && (
          <div className="state-box state-error" role="alert">
            <p className="state-title">Could not load tickets</p>
            <p className="state-text">{errorMessage}</p>
            <button
              type="button"
              className="retry-button"
              onClick={() => setReloadCount(reloadCount + 1)}
            >
              Try Again
            </button>
          </div>
        )}

        {/* Show dashboard content when data has loaded successfully */}
        {!isLoading && errorMessage === "" && (
          <>
            <SummaryCards stats={stats} />

            <Filters
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              selectedPriority={selectedPriority}
              selectedStatus={selectedStatus}
              onSearchChange={setSearchQuery}
              onCategoryChange={setSelectedCategory}
              onPriorityChange={setSelectedPriority}
              onStatusChange={setSelectedStatus}
              onResetFilters={handleResetFilters}
            />

            <TicketTable tickets={filteredTickets} totalCount={tickets.length} />
          </>
        )}
      </main>
    </div>
  );
}

export default Dashboard;

