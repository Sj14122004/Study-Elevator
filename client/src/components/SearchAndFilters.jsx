import { CLASS_OPTIONS, STREAM_OPTIONS } from '../constants/studentOptions'

function SearchAndFilters({
  searchText,
  onSearchChange,
  classFilter,
  onClassChange,
  streamFilter,
  onStreamChange,
  hasActiveFilters,
  onClear,
}) {
  const inputClasses =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200'

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto]">
      <input
        type="search"
        value={searchText}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search by student name"
        aria-label="Search by student name"
        className={`${inputClasses} sm:col-span-2 lg:col-span-1`}
      />

      <select
        value={classFilter}
        onChange={(event) => onClassChange(event.target.value)}
        aria-label="Filter by class"
        className={inputClasses}
      >
        <option value="">All classes</option>
        {CLASS_OPTIONS.map((classOption) => (
          <option key={classOption} value={classOption}>
            Class {classOption}
          </option>
        ))}
      </select>

      <select
        value={streamFilter}
        onChange={(event) => onStreamChange(event.target.value)}
        aria-label="Filter by stream"
        className={inputClasses}
      >
        <option value="">All streams</option>
        {STREAM_OPTIONS.map((stream) => (
          <option key={stream} value={stream}>
            {stream}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={onClear}
        disabled={!hasActiveFilters}
        className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50 sm:col-span-2 lg:col-span-1"
      >
        Clear
      </button>
    </div>
  )
}

export default SearchAndFilters
