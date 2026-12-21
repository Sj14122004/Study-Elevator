import { useState } from 'react'
import { CLASS_OPTIONS, STREAM_OPTIONS } from '../constants/studentOptions'
import { validateStudent } from '../utils/validateStudent'
import FormField from './FormField'
import InterestPicker from './InterestPicker'

const EMPTY_STUDENT = {
  name: '',
  studentClass: '',
  stream: '',
  interests: [],
}

function getInitialValues(studentToEdit) {
  if (!studentToEdit) {
    return EMPTY_STUDENT
  }

  return {
    name: studentToEdit.name,
    studentClass: studentToEdit.studentClass,
    stream: studentToEdit.stream,     
    interests: studentToEdit.interests,
  }
}

function StudentForm({ studentToEdit, onSave, onCancelEdit }) {
  const [values, setValues] = useState(getInitialValues(studentToEdit))
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  const isEditing = Boolean(studentToEdit)

  function updateField(field, value) {
    setValues((currentValues) => ({ ...currentValues, [field]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [field]: '' }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setServerError('')

    const validationErrors = validateStudent(values)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setIsSaving(true)

    try {
      await onSave(values)

      if (!isEditing) {
        setValues(EMPTY_STUDENT)
      }
    } catch (error) {
      setServerError(error.message)
      setErrors(error.fieldErrors || {})
    } finally {
      setIsSaving(false)
    }
  }

  const inputClasses =
    'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200'

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <h2 className="text-lg font-semibold text-slate-800">
        {isEditing ? 'Edit Student' : 'Add a Student'}
      </h2>

      {serverError && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{serverError}</p>
      )}

      <FormField label="Student Name" htmlFor="name" error={errors.name}>
        <input
          id="name"
          type="text"
          value={values.name}
          onChange={(event) => updateField('name', event.target.value)}
          placeholder="e.g. Aarav Sharma"
          maxLength={60}
          className={inputClasses}
        />
      </FormField>

      <FormField label="Class" htmlFor="studentClass" error={errors.studentClass}>
        <div id="studentClass" className="grid grid-cols-2 gap-2">
          {CLASS_OPTIONS.map((classOption) => {
            const isSelected = values.studentClass === classOption

            return (
              <button
                key={classOption}
                type="button"
                onClick={() => updateField('studentClass', classOption)}
                className={`rounded-lg border py-2 text-sm font-medium transition ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-slate-300 text-slate-600 hover:border-indigo-400'
                }`}
              >
                Class {classOption}
              </button>
            )
          })}
        </div>
      </FormField>

      <FormField label="Stream" htmlFor="stream" error={errors.stream}>
        <select
          id="stream"
          value={values.stream}
          onChange={(event) => updateField('stream', event.target.value)}
          className={inputClasses}
        >
          <option value="">Select a stream</option>
          {STREAM_OPTIONS.map((stream) => (
            <option key={stream} value={stream}>
              {stream}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Areas of Interest" htmlFor="customInterest" error={errors.interests}>
        <InterestPicker
          selectedInterests={values.interests}
          onChange={(interests) => updateField('interests', interests)}
        />
      </FormField>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isSaving}
          className="flex-1 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {isSaving ? 'Saving...' : isEditing ? 'Update Student' : 'Add Student'}
        </button>

        {isEditing && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default StudentForm
