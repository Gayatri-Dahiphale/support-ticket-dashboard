// src/components/Filters.tsx
// Renders the search input, category/priority/status dropdowns, and a reset button.

interface FiltersProps {
  searchQuery: string;
  selectedCategory: string;
  selectedPriority: string;
  selectedStatus: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onPriorityChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onResetFilters: () => void;
}

function Filters({
  searchQuery,
  selectedCategory,
  selectedPriority,
  selectedStatus,
  onSearchChange,
  onCategoryChange,
  onPriorityChange,
  onStatusChange,
  onResetFilters,
}: FiltersProps) {
  // Check if any filter is currently active so we can enable/disable the Reset button
  const hasActiveFilters =
    searchQuery !== "" ||
    selectedCategory !== "All" ||
    selectedPriority !== "All" ||
    selectedStatus !== "All";

  return (
    <section className="filters-card" aria-label="Search and filter tickets">
      {/* Search box: searches by customer name or subject */}
      <div className="filter-group filter-search">
        <label htmlFor="search-input" className="filter-label">
          Search
        </label>
        <input
          id="search-input"
          type="text"
          className="filter-input"
          placeholder="Search by customer name or subject..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      {/* Category dropdown */}
      <div className="filter-group">
        <label htmlFor="category-filter" className="filter-label">
          Category
        </label>
        <select
          id="category-filter"
          className="filter-select"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Account">Account</option>
          <option value="Billing">Billing</option>
          <option value="Technical">Technical</option>
        </select>
      </div>

      {/* Priority dropdown */}
      <div className="filter-group">
        <label htmlFor="priority-filter" className="filter-label">
          Priority
        </label>
        <select
          id="priority-filter"
          className="filter-select"
          value={selectedPriority}
          onChange={(event) => onPriorityChange(event.target.value)}
        >
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      {/* Status dropdown */}
      <div className="filter-group">
        <label htmlFor="status-filter" className="filter-label">
          Status
        </label>
        <select
          id="status-filter"
          className="filter-select"
          value={selectedStatus}
          onChange={(event) => onStatusChange(event.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      {/* Clear all filters button */}
      <div className="filter-actions">
        <button
          type="button"
          className="reset-button"
          onClick={onResetFilters}
          disabled={!hasActiveFilters}
        >
          Reset
        </button>
      </div>
    </section>
  );
}

export default Filters;

