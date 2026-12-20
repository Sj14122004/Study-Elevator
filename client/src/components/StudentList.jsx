import StudentCard from './StudentCard'

function StatusMessage({ children }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center text-sm text-slate-500">
      {children}
    </div>
  )
}

function StudentList({
  students,
  hasActiveFilters,
  isLoading,
  loadError,
  onRetry,
  editingStudentId,
  onEdit,
  onDelete,
}) {
  if (isLoading) {
    return <StatusMessage>Loading students...</StatusMessage>
  }

  if (loadError) {
    return (
      <StatusMessage>
        <p className="mb-3 text-red-600">{loadError}</p>
        <button
          type="button"
          onClick={onRetry}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Try again
        </button>
      </StatusMessage>
    )
  }

  if (students.length === 0 && hasActiveFilters) {
    return <StatusMessage>No students match your search or filters.</StatusMessage>
  }

  if (students.length === 0) {
    return <StatusMessage>No students yet. Add the first one using the form.</StatusMessage>
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {students.map((student) => (
        <StudentCard
          key={student._id}
          student={student}
          isBeingEdited={student._id === editingStudentId}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default StudentList
