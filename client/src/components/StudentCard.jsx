function StudentCard({ student, isBeingEdited, onEdit, onDelete }) {
  return (
    <article
      className={`flex flex-col gap-4 rounded-xl border bg-white p-5 shadow-sm ${
        isBeingEdited ? 'border-indigo-500 ring-2 ring-indigo-100' : 'border-slate-200'
      }`}
    >
      <div>
        <h3 className="text-base font-semibold text-slate-800">{student.name}</h3>
        <div className="mt-2 flex flex-wrap gap-2 text-xs font-medium">
          <span className="rounded-md bg-sky-50 px-2 py-1 text-sky-700">
            Class {student.studentClass}
          </span>
          <span className="rounded-md bg-emerald-50 px-2 py-1 text-emerald-700">
            {student.stream}
          </span>
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">
          Interests
        </p>
        <ul className="flex flex-wrap gap-1.5">
          {student.interests.map((interest) => (
            <li
              key={interest}
              className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600"
            >
              {interest}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto flex gap-2 pt-2">
        <button
          type="button"
          onClick={() => onEdit(student)}
          className="flex-1 rounded-lg border border-slate-300 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(student)}
          className="flex-1 rounded-lg border border-red-200 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
        >
          Delete
        </button>
      </div>
    </article>
  )
}

export default StudentCard
