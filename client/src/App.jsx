import { useRef, useState } from 'react'
import SearchAndFilters from './components/SearchAndFilters'
import StudentForm from './components/StudentForm'
import StudentList from './components/StudentList'
import { useDebouncedValue } from './hooks/useDebouncedValue'
import { useStudents } from './hooks/useStudents'

function App() {
  const [studentToEdit, setStudentToEdit] = useState(null)
  const [searchText, setSearchText] = useState('')
  const [classFilter, setClassFilter] = useState('')
  const [streamFilter, setStreamFilter] = useState('')
  const [notice, setNotice] = useState(null)
  const noticeTimer = useRef(null)

  const debouncedSearch = useDebouncedValue(searchText, 300)
  const hasActiveFilters = Boolean(searchText || classFilter || streamFilter)

  const {
    students,
    isLoading,
    loadError,
    retryLoading,
    addStudent,
    editStudent,
    removeStudent,
  } = useStudents({
    search: debouncedSearch,
    studentClass: classFilter,
    stream: streamFilter,
  })

  function showNotice(type, text) {
    clearTimeout(noticeTimer.current)
    setNotice({ type, text })
    noticeTimer.current = setTimeout(() => setNotice(null), 3000)
  }

  async function handleSave(details) {
    if (studentToEdit) {
      await editStudent(studentToEdit._id, details)
      setStudentToEdit(null)
      showNotice('success', 'Student updated successfully')
    } else {
      await addStudent(details)
      showNotice('success', 'Student added successfully')
    }
  }

  function handleEdit(student) {
    setStudentToEdit(student)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleDelete(student) {
    const isConfirmed = window.confirm(`Delete ${student.name}? This cannot be undone.`)

    if (!isConfirmed) {
      return
    }

    try {
      await removeStudent(student._id)

      if (studentToEdit?._id === student._id) {
        setStudentToEdit(null)
      }

      showNotice('success', 'Student deleted')
    } catch (error) {
      showNotice('error', error.message)
    }
  }

  function clearFilters() {
    setSearchText('')
    setClassFilter('')
    setStreamFilter('')
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
          <h1 className="text-xl font-bold sm:text-2xl">Student Career Exploration Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">
            Add students, track their streams and explore theirs career interests.
          </p>
        </div>
      </header>

      {notice && (
        <div
          role="status"
          className={`fixed right-4 bottom-4 left-4 z-10 rounded-lg px-4 py-3 text-sm font-medium text-white shadow-lg sm:left-auto ${
            notice.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'
          }`}
        >
          {notice.text}
        </div>
      )}

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[380px_1fr]">
        <section className="self-start rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-6">
          <StudentForm
            key={studentToEdit?._id || 'new-student'}
            studentToEdit={studentToEdit}
            onSave={handleSave}
            onCancelEdit={() => setStudentToEdit(null)}
          />
        </section>

        <section className="space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="text-lg font-semibold">Registered Students</h2>
            <span className="text-sm text-slate-500">
              {students.length} {students.length === 1 ? 'student' : 'students'}
            </span>
          </div>

          <SearchAndFilters
            searchText={searchText}
            onSearchChange={setSearchText}
            classFilter={classFilter}
            onClassChange={setClassFilter}
            streamFilter={streamFilter}
            onStreamChange={setStreamFilter}
            hasActiveFilters={hasActiveFilters}
            onClear={clearFilters}
          />

          <StudentList
            students={students}
            hasActiveFilters={hasActiveFilters}
            isLoading={isLoading}
            loadError={loadError}
            onRetry={retryLoading}
            editingStudentId={studentToEdit?._id}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </section>
      </main>
    </div>
  )
}

export default App
